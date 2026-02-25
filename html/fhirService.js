/**
 * FHIR R4 Service - MetaCardio
 * Servicio para gestión de recursos FHIR y transacciones con servidor FHIR
 * TIS Health - 2026
 */

// Configuración del servidor FHIR (ajustar según implementación)
const FHIR_BASE_URL = 'http://localhost:8080/fhir'; // Puede ser Hapi FHIR, Azure FHIR, etc.

class FHIRService {
    constructor(baseUrl = FHIR_BASE_URL) {
        this.baseUrl = baseUrl;
    }

    // ==================== MÉTODOS CRUD PARA PACIENTES ====================

    /**
     * GET - Buscar paciente por identificador
     * @param {string} identifier - Número de identificación del paciente
     * @returns {Promise<Object>} Recurso Patient o null
     */
    async getPatient(identifier) {
        try {
            const response = await fetch(
                `${this.baseUrl}/Patient?identifier=${identifier}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/fhir+json',
                        'Accept': 'application/fhir+json'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const bundle = await response.json();
            
            // Retornar el primer paciente encontrado
            if (bundle.entry && bundle.entry.length > 0) {
                return bundle.entry[0].resource;
            }
            
            return null; // Paciente no encontrado
        } catch (error) {
            console.error('Error al buscar paciente:', error);
            throw error;
        }
    }

    /**
     * POST - Crear nuevo paciente
     * @param {Object} patientData - Datos del paciente
     * @returns {Promise<Object>} Recurso Patient creado
     */
    async createPatient(patientData) {
        const patientResource = this.buildPatientResource(patientData);
        
        try {
            const response = await fetch(`${this.baseUrl}/Patient`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/fhir+json',
                    'Accept': 'application/fhir+json'
                },
                body: JSON.stringify(patientResource)
            });

            if (!response.ok) {
                throw new Error(`Error al crear paciente: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error al crear paciente:', error);
            throw error;
        }
    }

    /**
     * PUT - Actualizar paciente existente
     * @param {string} patientId - ID del recurso Patient
     * @param {Object} patientData - Datos actualizados
     * @returns {Promise<Object>} Recurso Patient actualizado
     */
    async updatePatient(patientId, patientData) {
        const patientResource = this.buildPatientResource(patientData, patientId);
        
        try {
            const response = await fetch(`${this.baseUrl}/Patient/${patientId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/fhir+json',
                    'Accept': 'application/fhir+json'
                },
                body: JSON.stringify(patientResource)
            });

            if (!response.ok) {
                throw new Error(`Error al actualizar paciente: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error al actualizar paciente:', error);
            throw error;
        }
    }

    // ==================== TRANSACCIÓN BUNDLE ====================

    /**
     * Enviar Bundle de transacción completo (Patient + Observations + Composition)
     * @param {Object} completeData - Datos completos del paciente y cálculos
     * @returns {Promise<Object>} Bundle de respuesta
     */
    async submitBundle(completeData) {
        const bundle = this.buildTransactionBundle(completeData);
        
        try {
            const response = await fetch(this.baseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/fhir+json',
                    'Accept': 'application/fhir+json'
                },
                body: JSON.stringify(bundle)
            });

            if (!response.ok) {
                throw new Error(`Error en transacción: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error al enviar bundle:', error);
            throw error;
        }
    }

    // ==================== CONSTRUCCIÓN DE RECURSOS ====================

    /**
     * Construir recurso Patient FHIR
     */
    buildPatientResource(data, id = null) {
        const resource = {
            resourceType: 'Patient',
            identifier: [
                {
                    use: 'official',
                    type: {
                        coding: [{
                            system: 'http://terminology.hl7.org/CodeSystem/v2-0203',
                            code: 'NI',
                            display: 'National unique individual identifier'
                        }]
                    },
                    value: data.identifier || data.documentNumber
                }
            ],
            name: [
                {
                    use: 'official',
                    family: data.lastName || '',
                    given: data.firstName ? [data.firstName] : []
                }
            ],
            gender: data.gender === 'male' ? 'male' : 'female',
            birthDate: data.birthDate || this.calculateBirthDate(data.age)
        };

        if (id) {
            resource.id = id;
        }

        return resource;
    }

    /**
     * Construir Observation para IMC
     */
    buildBMIObservation(bmi, patientId) {
        return {
            resourceType: 'Observation',
            status: 'final',
            category: [{
                coding: [{
                    system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                    code: 'vital-signs',
                    display: 'Vital Signs'
                }]
            }],
            code: {
                coding: [{
                    system: 'http://loinc.org',
                    code: '39156-5',
                    display: 'Body mass index (BMI) [Ratio]'
                }, {
                    system: 'http://snomed.info/sct',
                    code: '60621009',
                    display: 'Body mass index'
                }]
            },
            subject: {
                reference: `Patient/${patientId}`
            },
            effectiveDateTime: new Date().toISOString(),
            valueQuantity: {
                value: parseFloat(bmi),
                unit: 'kg/m2',
                system: 'http://unitsofmeasure.org',
                code: 'kg/m2'
            }
        };
    }

    /**
     * Construir Observation para Perímetro Abdominal
     */
    buildWaistObservation(waist, gender, patientId) {
        const interpretation = this.getWaistInterpretation(waist, gender);
        
        return {
            resourceType: 'Observation',
            status: 'final',
            category: [{
                coding: [{
                    system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                    code: 'vital-signs',
                    display: 'Vital Signs'
                }]
            }],
            code: {
                coding: [{
                    system: 'http://loinc.org',
                    code: '8280-0',
                    display: 'Waist Circumference'
                }, {
                    system: 'http://snomed.info/sct',
                    code: '276361009',
                    display: 'Waist circumference'
                }]
            },
            subject: {
                reference: `Patient/${patientId}`
            },
            effectiveDateTime: new Date().toISOString(),
            valueQuantity: {
                value: waist,
                unit: 'cm',
                system: 'http://unitsofmeasure.org',
                code: 'cm'
            },
            interpretation: [{
                coding: [{
                    system: 'http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',
                    code: interpretation.code,
                    display: interpretation.display
                }]
            }]
        };
    }

    /**
     * Construir Observation para FINDRISC
     */
    buildFINDRISCObservation(score, interpretation, patientId) {
        return {
            resourceType: 'Observation',
            status: 'final',
            category: [{
                coding: [{
                    system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                    code: 'survey',
                    display: 'Survey'
                }]
            }],
            code: {
                coding: [{
                    system: 'http://loinc.org',
                    code: '80562-2',
                    display: 'Diabetes risk score'
                }, {
                    system: 'http://snomed.info/sct',
                    code: '428554004',
                    display: 'Risk assessment for diabetes mellitus'
                }]
            },
            subject: {
                reference: `Patient/${patientId}`
            },
            effectiveDateTime: new Date().toISOString(),
            valueInteger: score,
            interpretation: [{
                text: interpretation
            }],
            note: [{
                text: `Puntuación FINDRISC: ${score}. ${interpretation}`
            }]
        };
    }

    /**
     * Construir Observation para Framingham
     */
    buildFraminghamObservation(score, interpretation, patientId) {
        return {
            resourceType: 'Observation',
            status: 'final',
            category: [{
                coding: [{
                    system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                    code: 'survey',
                    display: 'Survey'
                }]
            }],
            code: {
                coding: [{
                    system: 'http://loinc.org',
                    code: '80945-9',
                    display: 'Framingham cardiovascular disease 10-year risk [Likelihood] Calculated'
                }, {
                    system: 'http://snomed.info/sct',
                    code: '441481004',
                    display: 'Assessment of cardiovascular risk'
                }]
            },
            subject: {
                reference: `Patient/${patientId}`
            },
            effectiveDateTime: new Date().toISOString(),
            valueQuantity: {
                value: score,
                unit: '%',
                system: 'http://unitsofmeasure.org',
                code: '%'
            },
            interpretation: [{
                text: interpretation
            }],
            note: [{
                text: `Riesgo cardiovascular a 10 años: ${score}%. ${interpretation}`
            }]
        };
    }

    /**
     * Construir Composition para documento clínico
     */
    buildComposition(patientId, observations) {
        return {
            resourceType: 'Composition',
            status: 'final',
            type: {
                coding: [{
                    system: 'http://loinc.org',
                    code: '55112-7',
                    display: 'Document summary'
                }]
            },
            subject: {
                reference: `Patient/${patientId}`
            },
            date: new Date().toISOString(),
            author: [{
                display: 'MetaCardio System - TIS Health'
            }],
            title: 'Informe de Riesgo Cardiovascular y Metabólico - MetaCardio',
            section: [
                {
                    title: 'Índice de Masa Corporal (IMC)',
                    code: {
                        coding: [{
                            system: 'http://loinc.org',
                            code: '39156-5',
                            display: 'Body mass index'
                        }]
                    },
                    entry: [{
                        reference: `Observation/${observations.bmi.id || 'bmi-obs'}`
                    }]
                },
                {
                    title: 'Perímetro Abdominal',
                    code: {
                        coding: [{
                            system: 'http://loinc.org',
                            code: '8280-0',
                            display: 'Waist Circumference'
                        }]
                    },
                    entry: [{
                        reference: `Observation/${observations.waist.id || 'waist-obs'}`
                    }]
                },
                {
                    title: 'Evaluación de Riesgo Diabetes Tipo 2 (FINDRISC)',
                    code: {
                        coding: [{
                            system: 'http://loinc.org',
                            code: '80562-2',
                            display: 'Diabetes risk score'
                        }]
                    },
                    entry: [{
                        reference: `Observation/${observations.findrisc.id || 'findrisc-obs'}`
                    }]
                },
                {
                    title: 'Evaluación de Riesgo Cardiovascular (Framingham)',
                    code: {
                        coding: [{
                            system: 'http://loinc.org',
                            code: '80945-9',
                            display: 'Framingham risk score'
                        }]
                    },
                    entry: [{
                        reference: `Observation/${observations.framingham.id || 'framingham-obs'}`
                    }]
                }
            ]
        };
    }

    /**
     * Construir Bundle de transacción completo
     */
    buildTransactionBundle(data) {
        const patientId = data.patientId || 'temp-patient';
        
        // Crear todas las observaciones
        const bmiObs = this.buildBMIObservation(data.scores.bmi, patientId);
        const waistObs = this.buildWaistObservation(data.patientData.waist, data.patientData.gender, patientId);
        const findriscObs = this.buildFINDRISCObservation(
            data.scores.findrisc, 
            data.recommendations.findrisc, 
            patientId
        );
        const framinghamObs = this.buildFraminghamObservation(
            data.scores.framingham, 
            data.recommendations.framingham, 
            patientId
        );

        // Crear composición
        const composition = this.buildComposition(patientId, {
            bmi: bmiObs,
            waist: waistObs,
            findrisc: findriscObs,
            framingham: framinghamObs
        });

        // Construir Bundle de transacción
        const bundle = {
            resourceType: 'Bundle',
            type: 'transaction',
            entry: []
        };

        // Agregar o actualizar paciente
        if (data.isNewPatient) {
            bundle.entry.push({
                fullUrl: `urn:uuid:patient-${Date.now()}`,
                resource: this.buildPatientResource(data.patientData),
                request: {
                    method: 'POST',
                    url: 'Patient'
                }
            });
        } else {
            bundle.entry.push({
                fullUrl: `${this.baseUrl}/Patient/${patientId}`,
                resource: this.buildPatientResource(data.patientData, patientId),
                request: {
                    method: 'PUT',
                    url: `Patient/${patientId}`
                }
            });
        }

        // Agregar observaciones
        [bmiObs, waistObs, findriscObs, framinghamObs].forEach((obs, index) => {
            bundle.entry.push({
                fullUrl: `urn:uuid:obs-${index}-${Date.now()}`,
                resource: obs,
                request: {
                    method: 'POST',
                    url: 'Observation'
                }
            });
        });

        // Agregar composición
        bundle.entry.push({
            fullUrl: `urn:uuid:composition-${Date.now()}`,
            resource: composition,
            request: {
                method: 'POST',
                url: 'Composition'
            }
        });

        return bundle;
    }

    // ==================== UTILIDADES ====================

    getWaistInterpretation(waist, gender) {
        if (gender === 'male') {
            if (waist > 102) return { code: 'H', display: 'High' };
            if (waist >= 94) return { code: 'I', display: 'Intermediate' };
            return { code: 'N', display: 'Normal' };
        } else {
            if (waist > 88) return { code: 'H', display: 'High' };
            if (waist >= 80) return { code: 'I', display: 'Intermediate' };
            return { code: 'N', display: 'Normal' };
        }
    }

    calculateBirthDate(age) {
        const today = new Date();
        const birthYear = today.getFullYear() - age;
        return `${birthYear}-01-01`;
    }
}

// Exportar instancia del servicio a window para acceso global
window.fhirService = new FHIRService();
window.FHIRService = FHIRService;
