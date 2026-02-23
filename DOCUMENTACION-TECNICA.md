# MetaCardio - Documentación Técnica y Referencias Bibliográficas

## 1. INTRODUCCIÓN

MetaCardio es una solución mHealth (mobile Health) desarrollada por TIS Health para la evaluación integral del riesgo cardiovascular y metabólico de pacientes, siguiendo estándares internacionales de interoperabilidad FHIR R4 y terminología clínica SNOMED-CT/LOINC.

### Objetivo
Proporcionar una herramienta de apoyo clínico que permita:
- Calcular riesgo de diabetes tipo 2 (escala FINDRISC)
- Calcular riesgo cardiovascular a 10 años (escala Framingham)
- Registrar mediciones antropométricas (IMC, perímetro abdominal)
- Generar recomendaciones basadas en evidencia
- Almacenar resultados en formato FHIR para interoperabilidad

---

## 2. ESCALAS DE RIESGO IMPLEMENTADAS

### 2.1. Escala FINDRISC (Finnish Diabetes Risk Score)

#### Descripción
FINDRISC es un cuestionario validado internacionalmente para predicción del riesgo de desarrollo de diabetes tipo 2 en población general.

#### Puntuación y Estratificación

| Puntos | Riesgo a 10 años | Interpretación | Recomendación Clínica |
|--------|------------------|----------------|----------------------|
| < 7    | < 1%             | Bajo           | Mantener estilos de vida saludables. Reevaluar en 5 años. |
| 7-11   | 4%               | Ligero         | Consejería breve sobre alimentación y ejercicio. Reevaluar en 3 años. |
| 12-14  | 17%              | Moderado       | Intervención en estilo de vida. Considerar tamizaje de glucemia (Glucosa/HbA1c). |
| 15-20  | 33%              | Alto           | Derivación a consulta médica. Realizar PTOG o HbA1c. Iniciar programa intensivo. |
| > 20   | 50%              | Muy Alto       | Derivación prioritaria. Alta sospecha de diabetes no diagnosticada. Requiere diagnóstico y manejo. |

#### Criterios de Puntuación

**Edad (años)**
- < 45 años: 0 puntos
- 45-54: 2 puntos
- 55-64: 3 puntos
- > 64: 4 puntos

**Índice de Masa Corporal (kg/m²)**
- < 25: 0 puntos
- 25-30: 1 punto
- > 30: 3 puntos

**Perímetro Abdominal (cm)**
- Hombres: < 94cm (0 pts), 94-102cm (3 pts), > 102cm (4 pts)
- Mujeres: < 80cm (0 pts), 80-88cm (3 pts), > 88cm (4 pts)

**Actividad Física**
- ≥ 30 min/día: 0 puntos
- < 30 min/día: 2 puntos

**Consumo de Verduras/Frutas**
- Diario: 0 puntos
- No diario: 1 punto

**Medicación Antihipertensiva**
- No: 0 puntos
- Sí: 2 puntos

**Historia de Glucemia Elevada**
- No: 0 puntos
- Sí: 5 puntos

**Historia Familiar de Diabetes**
- No: 0 puntos
- Sí, 2do grado (abuelos, tíos, primos): 3 puntos
- Sí, 1er grado (padres, hermanos, hijos): 5 puntos

#### Referencias Bibliográficas

1. **Lindström J, Tuomilehto J.** The Diabetes Risk Score: A practical tool to predict type 2 diabetes risk. *Diabetes Care.* 2003;26(3):725-731. [DOI: 10.2337/diacare.26.3.725]

2. **Lindström J, Louheranta A, Mannelin M, et al.** The Finnish Diabetes Prevention Study (DPS): Lifestyle intervention and 3-year results on diet and physical activity. *Diabetes Care.* 2003;26(12):3230-3236.

3. **Saaristo T, Peltonen M, Lindström J, et al.** Cross-sectional evaluation of the Finnish Diabetes Risk Score: a tool to identify undetected type 2 diabetes, abnormal glucose tolerance and metabolic syndrome. *Diab Vasc Dis Res.* 2005;2(2):67-72.

4. **Ministerio de Salud y Protección Social de Colombia.** Guía de Práctica Clínica para el diagnóstico, tratamiento y seguimiento de la diabetes mellitus tipo 2 en la población mayor de 18 años. 2016. Disponible en: https://www.minsalud.gov.co

---

### 2.2. Escala de Riesgo Cardiovascular de Framingham

#### Descripción
El Framingham Risk Score es una ecuación validada que estima el riesgo de evento cardiovascular (infarto de miocardio, ACV, muerte cardiovascular) a 10 años.

#### Estratificación de Riesgo

| Riesgo CV a 10 años | Categoría    | Recomendación (ATP III / AHA) |
|---------------------|--------------|-------------------------------|
| < 10%               | Bajo         | Felicitar al paciente. Reforzar hábitos saludables. Control cada 2-5 años. |
| 10-20%              | Intermedio   | Monitoreo frecuente. Considerar estatinas si hay factores agravantes (LDL elevado, síndrome metabólico). Control estricto de PA (<130/80 mmHg). |
| > 20%               | Alto (Equivalente Riesgo Coronario) | Intervención farmacológica intensiva: Estatinas (meta LDL <70-100 mg/dL), AAS 81-100mg/día, Control PA estricto, Modificación intensiva de estilos de vida. |

#### Variables del Modelo
- Edad
- Sexo biológico
- Presión arterial sistólica
- Colesterol total
- Colesterol HDL
- Tabaquismo actual
- Diabetes mellitus
- Uso de medicación antihipertensiva

#### Intervenciones Basadas en Riesgo

**Riesgo Bajo (<10%)**
- Educación sobre estilos de vida
- Dieta DASH o mediterránea
- Actividad física 150 min/semana
- Control cada 2-5 años

**Riesgo Intermedio (10-20%)**
- Considerar estatinas si LDL >130 mg/dL o presencia de síndrome metabólico
- Meta LDL <100 mg/dL
- Control trimestral de factores de riesgo
- Score de calcio coronario opcional

**Riesgo Alto (>20%)**
- Estatinas de alta intensidad (atorvastatina 40-80mg, rosuvastatina 20-40mg)
- Meta LDL <70 mg/dL (algunas guías <55 mg/dL)
- AAS 81-100 mg/día (si no hay contraindicación)
- Control mensual hasta estabilización
- Referencia a cardiología

#### Referencias Bibliográficas

1. **D'Agostino RB Sr, Vasan RS, Pencina MJ, et al.** General cardiovascular risk profile for use in primary care: the Framingham Heart Study. *Circulation.* 2008;117(6):743-753. [DOI: 10.1161/CIRCULATIONAHA.107.699579]

2. **Wilson PW, D'Agostino RB, Levy D, et al.** Prediction of coronary heart disease using risk factor categories. *Circulation.* 1998;97(18):1837-1847.

3. **National Cholesterol Education Program (NCEP) Expert Panel.** Third Report of the National Cholesterol Education Program (NCEP) Expert Panel on Detection, Evaluation, and Treatment of High Blood Cholesterol in Adults (Adult Treatment Panel III) final report. *Circulation.* 2002;106(25):3143-3421.

4. **Arnett DK, Blumenthal RS, Albert MA, et al.** 2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease: A Report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines. *Circulation.* 2019;140(11):e596-e646. [DOI: 10.1161/CIR.0000000000000678]

---

## 3. MEDICIONES ANTROPOMÉTRICAS

### 3.1. Índice de Masa Corporal (IMC)

#### Clasificación OMS

| IMC (kg/m²) | Clasificación | Riesgo de Comorbilidades |
|-------------|---------------|-------------------------|
| < 18.5      | Bajo peso     | Bajo (riesgo de otros problemas) |
| 18.5-24.9   | Normal        | Promedio |
| 25.0-29.9   | Sobrepeso     | Aumentado |
| 30.0-34.9   | Obesidad I    | Moderado |
| 35.0-39.9   | Obesidad II   | Severo |
| ≥ 40        | Obesidad III  | Muy severo |

#### Referencias
1. **World Health Organization.** Obesity: preventing and managing the global epidemic. Report of a WHO consultation. *WHO Technical Report Series 894.* Geneva: WHO, 2000.

### 3.2. Perímetro Abdominal

#### Puntos de Corte para Obesidad Abdominal

**Población Caucásica (IDF Criteria)**
- Hombres: > 94 cm (riesgo aumentado), > 102 cm (riesgo sustancialmente aumentado)
- Mujeres: > 80 cm (riesgo aumentado), > 88 cm (riesgo sustancialmente aumentado)

**Significancia Clínica**
El perímetro abdominal es un marcador de adiposidad visceral y predictor independiente de:
- Síndrome metabólico
- Diabetes tipo 2
- Enfermedad cardiovascular
- Mortalidad general

#### Referencias
1. **International Diabetes Federation.** The IDF consensus worldwide definition of the metabolic syndrome. Brussels: IDF, 2006.

2. **Alberti KG, Eckel RH, Grundy SM, et al.** Harmonizing the metabolic syndrome: a joint interim statement of the International Diabetes Federation Task Force on Epidemiology and Prevention. *Circulation.* 2009;120(16):1640-1645.

---

## 4. ESTÁNDARES DE INTEROPERABILIDAD

### 4.1. FHIR R4 (Fast Healthcare Interoperability Resources)

#### Recursos Implementados

1. **Patient**: Datos demográficos del paciente
2. **Observation**: Mediciones clínicas y cálculos de riesgo
   - IMC (LOINC: 39156-5)
   - Perímetro abdominal (LOINC: 8280-0)
   - FINDRISC score (LOINC: 80562-2)
   - Framingham risk (LOINC: 80945-9)
3. **Composition**: Documento clínico estructurado con secciones
4. **Bundle**: Transacción completa (type: transaction)

#### Referencias
1. **HL7 International.** FHIR Release 4 (R4) Specification. Disponible en: http://hl7.org/fhir/R4/

### 4.2. Terminología Clínica

#### LOINC (Logical Observation Identifiers Names and Codes)
- 39156-5: Body mass index (BMI)
- 8280-0: Waist Circumference
- 80562-2: Diabetes risk score
- 80945-9: Framingham cardiovascular disease 10-year risk

#### SNOMED CT (Systematized Nomenclature of Medicine - Clinical Terms)
- 60621009: Body mass index
- 276361009: Waist circumference
- 428554004: Risk assessment for diabetes mellitus
- 441481004: Assessment of cardiovascular risk

#### Referencias
1. **Regenstrief Institute.** LOINC - Logical Observation Identifiers Names and Codes. Disponible en: https://loinc.org

2. **SNOMED International.** SNOMED CT. Disponible en: https://www.snomed.org

---

## 5. ARQUITECTURA DE LA SOLUCIÓN

### 5.1. Componentes

```
┌─────────────────────────────────────────┐
│     MetaCardio Web Application          │
│  (React + Tailwind CSS + Lucide Icons)  │
└────────────────┬────────────────────────┘
                 │
                 │ FHIR R4 API
                 │
┌────────────────▼────────────────────────┐
│        FHIR Service Layer               │
│  (fhirService.js - CRUD Operations)     │
└────────────────┬────────────────────────┘
                 │
                 │ HTTP REST API
                 │
┌────────────────▼────────────────────────┐
│       FHIR Server (HAPI FHIR,           │
│    Azure FHIR, AWS HealthLake, etc.)    │
└─────────────────────────────────────────┘
```

### 5.2. Flujo de Datos

1. **Búsqueda de Paciente (GET)**
   - Usuario ingresa identificación
   - Sistema realiza GET a `/Patient?identifier={id}`
   - Si existe, carga datos en formulario
   - Si no existe, prepara formulario para crear nuevo paciente

2. **Captura de Datos Clínicos**
   - Usuario completa datos antropométricos y factores de riesgo
   - Sistema calcula automáticamente IMC, FINDRISC y Framingham
   - Muestra recomendaciones en tiempo real

3. **Guardado en FHIR Server (POST/PUT + Transaction)**
   - Sistema construye Bundle de transacción con:
     - Patient (POST si nuevo, PUT si existe)
     - Observations (IMC, perímetro, FINDRISC, Framingham)
     - Composition (documento clínico)
   - Envía Bundle a FHIR server
   - Server procesa transacción atómica

4. **Exportación Local**
   - Usuario puede descargar Bundle JSON para uso offline
   - Permite importación posterior o envío a otro sistema FHIR

---

## 6. CONFIGURACIÓN E IMPLEMENTACIÓN

### 6.1. Requisitos del Sistema

#### Frontend
- Node.js 16+
- React 18+
- Navegador moderno (Chrome, Firefox, Edge, Safari)

#### Backend (FHIR Server)
Opciones recomendadas:
1. **HAPI FHIR** (Open Source)
   - Descargar de: https://hapifhir.io
   - Soporta FHIR R4
   - Java 11+ requerido

2. **Azure FHIR Service** (Cloud)
   - Servicio gestionado de Microsoft
   - Cumplimiento HIPAA/HITRUST

3. **AWS HealthLake** (Cloud)
   - Servicio gestionado de Amazon
   - Análisis integrado con AI/ML

### 6.2. Instalación Local

```bash
# 1. Clonar repositorio
git clone https://github.com/tishealth/meta-cardio.git
cd meta-cardio

# 2. Instalar dependencias
npm install

# 3. Configurar URL del servidor FHIR
# Editar html/fhirService.js
const FHIR_BASE_URL = 'http://localhost:8080/fhir'; # Ajustar según servidor

# 4. Iniciar servidor de desarrollo
npm start

# 5. Abrir navegador en http://localhost:3000
```

### 6.3. Despliegue en Producción

#### Opción 1: Servidor Web Tradicional
```bash
npm run build
# Copiar contenido de build/ a servidor web (Apache, Nginx)
```

#### Opción 2: Cloud Hosting
- **Azure Static Web Apps**
- **AWS S3 + CloudFront**
- **Netlify**
- **Vercel**

---

## 7. CONSIDERACIONES CLÍNICAS

### 7.1. Limitaciones
- Las escalas de riesgo son herramientas de tamizaje, NO reemplazan el juicio clínico
- FINDRISC no aplica para pacientes con diagnóstico previo de diabetes
- Framingham puede subestimar riesgo en:
  - Población hispana/latina
  - Personas con antecedentes familiares prematuros de ECV
  - Presencia de marcadores inflamatorios elevados

### 7.2. Poblaciones Especiales
- **Adultos jóvenes (<40 años)**: Considerar score de riesgo lifetime
- **Adultos mayores (>75 años)**: Individualizar tratamiento, considerar fragilidad
- **Embarazo**: No aplican estas escalas, usar protocolos específicos

---

## 8. REFERENCIAS ADICIONALES

### Guías Clínicas Internacionales

1. **American Diabetes Association.** Standards of Medical Care in Diabetes—2023. *Diabetes Care.* 2023;46(Supplement 1):S1-S291.

2. **European Society of Cardiology.** 2021 ESC Guidelines on cardiovascular disease prevention in clinical practice. *Eur Heart J.* 2021;42(34):3227-3337.

3. **Canadian Cardiovascular Society.** 2021 CCS Guidelines for the Management of Dyslipidemia for the Prevention of Cardiovascular Disease in Adults. *Can J Cardiol.* 2021;37(8):1129-1150.

### Recursos en Línea

- **HL7 FHIR:** http://hl7.org/fhir/
- **LOINC:** https://loinc.org
- **SNOMED International:** https://www.snomed.org
- **Framingham Heart Study:** https://framinghamheartstudy.org
- **IDF - International Diabetes Federation:** https://www.idf.org

---

## 9. CONTACTO Y SOPORTE

**Desarrollador:** TIS Health  
**Proyecto:** MetaCardio - mHealth Solution  
**Año:** 2026  
**Versión:** 1.0.0  

**Propósito Académico:** Este proyecto fue desarrollado como parte de un proyecto integrador en salud digital, demostrando la implementación de estándares internacionales de interoperabilidad en una solución mHealth práctica.

---

## 10. LICENCIA Y USO

Este software es proporcionado con fines educativos y demostrativos. Para uso clínico en entornos de producción, se requiere:
- Validación clínica adicional
- Cumplimiento regulatorio local (FDA, INVIMA, EMA, etc.)
- Certificación de dispositivo médico si aplica
- Auditoría de seguridad y privacidad (HIPAA, GDPR)

---

**Fecha de última actualización:** Febrero 23, 2026
