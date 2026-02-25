# 🫀 MetaCardio - Calculadora de Riesgo Cardiovascular y Metabólico

![FHIR R4](https://img.shields.io/badge/FHIR-R4-blue) ![SNOMED CT](https://img.shields.io/badge/SNOMED-CT-green) ![LOINC](https://img.shields.io/badge/LOINC-Compatible-orange) ![License](https://img.shields.io/badge/License-Academic-yellow)

**MetaCardio** es una solución mHealth (mobile Health) desarrollada para profesionales de la salud que permite calcular el riesgo cardiovascular y metabólico de pacientes mediante escalas internacionales validadas (FINDRISC y Framingham), implementando estándares de interoperabilidad FHIR R4 y terminología clínica internacional (SNOMED-CT, LOINC).

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Escalas Implementadas](#-escalas-implementadas)
- [Arquitectura](#-arquitectura)
- [Requisitos del Sistema](#-requisitos-del-sistema)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Recursos FHIR](#-recursos-fhir)
- [API Reference](#-api-reference)
- [Referencias Bibliográficas](#-referencias-bibliográficas)
- [Licencia y Responsabilidad](#-licencia-y-responsabilidad)
- [Contacto](#-contacto)

---

## ✨ Características

### Funcionalidades Principales

✅ **Gestión de Pacientes (CRUD)**
- Búsqueda de pacientes por identificación (GET)
- Creación de nuevos pacientes (POST)
- Actualización de información existente (PUT)
- Generación de recursos FHIR R4 compatibles

✅ **Cálculo de Riesgos**
- **FINDRISC**: Riesgo de desarrollo de diabetes tipo 2 a 10 años
- **Framingham**: Riesgo de infarto y ACV a 10 años
- **IMC**: Cálculo automático del Índice de Masa Corporal
- **Perímetro Abdominal**: Evaluación de obesidad central

✅ **Alertas y Recomendaciones**
- Alertas visuales según nivel de riesgo (bajo, moderado, alto, muy alto)
- Recomendaciones clínicas basadas en guías internacionales
- Indicaciones para intervención y seguimiento

✅ **Interoperabilidad FHIR**
- Composition: Documento clínico estructurado
- Observations: Mediciones y cálculos de riesgo
- Bundle: Transacciones completas tipo "transaction"
- Patient: Perfil demográfico del paciente

✅ **Estándares de Terminología**
- **LOINC**: Códigos para observaciones clínicas
- **SNOMED-CT**: Conceptos clínicos estandarizados
- **ICD-10**: Para condiciones médicas (opcional)

---

## 📊 Escalas Implementadas

### 1. FINDRISC (Finnish Diabetes Risk Score)

Escala validada para predecir el riesgo de desarrollar diabetes tipo 2 en los próximos 10 años.

**Estratificación de Riesgo:**
| Puntuación | Riesgo a 10 años | Categoría | Acción Recomendada |
|------------|------------------|-----------|-------------------|
| < 7        | < 1%            | Bajo      | Mantener estilos de vida saludables |
| 7-11       | 4%              | Ligero    | Consejería sobre alimentación y ejercicio |
| 12-14      | 17%             | Moderado  | Tamizaje de glucemia, intervención intensiva |
| 15-20      | 33%             | Alto      | Derivación médica, PTOG o HbA1c |
| > 20       | 50%             | Muy Alto  | Derivación prioritaria, sospecha DM2 |

**Variables:**
- Edad, IMC, Perímetro abdominal
- Actividad física, Consumo de frutas/verduras
- Medicación antihipertensiva
- Historia de glucemia elevada
- Antecedentes familiares de diabetes

**Referencias:**
- Lindström J, Tuomilehto J. Diabetes Care. 2003;26(3):725-731. DOI: 10.2337/diacare.26.3.725

---

### 2. Framingham Risk Score

Ecuación que estima el riesgo de evento cardiovascular mayor (infarto, ACV, muerte CV) a 10 años.

**Estratificación de Riesgo:**
| Riesgo CV a 10 años | Categoría | Acción Recomendada |
|---------------------|-----------|-------------------|
| < 10%              | Bajo      | Reforzar hábitos saludables, control 2-5 años |
| 10-20%             | Intermedio| Considerar estatinas, control PA estricto |
| > 20%              | Alto      | Estatinas + AAS, meta LDL <70 mg/dL |

**Variables:**
- Edad, Sexo
- Presión arterial sistólica
- Colesterol total y HDL
- Tabaquismo actual
- Diabetes mellitus
- Uso de antihipertensivos

**Referencias:**
- D'Agostino RB Sr, et al. Circulation. 2008;117(6):743-753. DOI: 10.1161/CIRCULATIONAHA.107.699579
- NCEP ATP III. Circulation. 2002;106(25):3143-3421.

---

### 3. Índice de Masa Corporal (IMC)

**Clasificación OMS:**
| IMC (kg/m²) | Categoría | Riesgo |
|-------------|-----------|--------|
| < 18.5     | Bajo peso | Desnutrición |
| 18.5-24.9  | Normal    | Saludable |
| 25.0-29.9  | Sobrepeso | Aumentado |
| 30.0-34.9  | Obesidad I| Moderado |
| 35.0-39.9  | Obesidad II| Severo |
| ≥ 40       | Obesidad III| Muy severo |

---

### 4. Perímetro Abdominal

**Criterios IDF (International Diabetes Federation):**
- **Hombres:** >94 cm (riesgo aumentado), >102 cm (riesgo alto)
- **Mujeres:** >80 cm (riesgo aumentado), >88 cm (riesgo alto)

Predictor de síndrome metabólico, diabetes tipo 2 y ECV.

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────┐
│        MetaCardio Web App               │
│   (React 18 + Tailwind CSS)            │
└───────────────┬─────────────────────────┘
                │
                │ HTTP REST API
                │ (FHIR R4 JSON)
                │
┌───────────────▼─────────────────────────┐
│       FHIR Service Layer                │
│     (fhirService.js)                    │
│  - searchPatient()                      │
│  - createPatient()                      │
│  - updatePatient()                      │
│  - createObservations()                 │
│  - createComposition()                  │
│  - createTransactionBundle()            │
└───────────────┬─────────────────────────┘
                │
                │ HTTP (GET/POST/PUT)
                │
┌───────────────▼─────────────────────────┐
│         FHIR Server                     │
│  (HAPI FHIR / Azure FHIR /              │
│   AWS HealthLake / Google FHIR)         │
└─────────────────────────────────────────┘
```

---

## 💻 Requisitos del Sistema

### Frontend
- **Navegador Web Moderno:**
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+
- **JavaScript habilitado**
- **Conexión a Internet** (para cargar dependencias desde CDN)

### Dependencias (Cargadas automáticamente vía CDN)
✅ **No requiere instalación de paquetes**

El proyecto usa las siguientes librerías desde CDN:
- React 18 (unpkg.com)
- ReactDOM 18 (unpkg.com)
- Babel Standalone (transpilación JSX en navegador)
- Tailwind CSS (Framework CSS)
- Lucide Icons (Iconos SVG)

Ver [DEPENDENCIAS.md](DEPENDENCIAS.md) para más detalles.

### Backend (FHIR Server) - Opcional
Si desea conectarse a un servidor FHIR real:

**Opción 1: HAPI FHIR (Open Source)**
- Java 11+
- Maven 3.6+
- Descarga: https://hapifhir.io

**Opción 2: Cloud Services**
- Azure FHIR Service
- AWS HealthLake
- Google Cloud Healthcare API

**Para Desarrollo Local:**
- Servidor web (Apache, Nginx, XAMPP)
- Python 3.8+ o Node.js 16+ (para servidor simple)

---

## 🚀 Instalación

### ⚡ INICIO RÁPIDO (Sin instalación)

**El proyecto NO requiere `npm install`. Funciona directamente con CDNs.**

### Método 1: Servidor Web Local (Recomendado)

#### Con XAMPP (Windows)
```bash
# 1. Instalar XAMPP desde https://www.apachefriends.org

# 2. Clonar o descargar el proyecto
cd C:\xampp\htdocs
git clone https://github.com/tishealth/meta-cardio.git
# O descomprimir el ZIP en C:\xampp\htdocs\meta-cardio

# 3. Iniciar Apache desde XAMPP Control Panel

# 4. Abrir navegador en:
http://localhost/meta-cardio/index.html
```

#### Con Python (Multiplataforma)
```bash
# 1. Descargar proyecto
git clone https://github.com/tishealth/meta-cardio.git
cd meta-cardio

# 2. Iniciar servidor HTTP simple (NO requiere instalar nada más)
python -m http.server 8000

# 3. Abrir navegador en:
http://localhost:8000/index.html
```

#### Con Node.js (Alternativa Opcional)
```bash
# 1. Descargar proyecto
git clone https://github.com/tishealth/meta-cardio.git
cd meta-cardio

# 2. (Opcional) Instalar http-server
npm install

# 3. Iniciar servidor
npm start
# O manualmente: npx http-server -p 8080

# 4. Abrir navegador en:
http://localhost:8080/index.html
```

---

### Método 2: Abrir Directamente desde el Sistema de Archivos

**Solo para pruebas básicas (algunas funciones pueden no funcionar por restricciones CORS):**

1. Descargar y descomprimir el proyecto
2. Abrir `index.html` directamente en el navegador
3. Si hay problemas con CORS, usar Método 1

---

## ⚙️ Configuración

### Configurar Servidor FHIR

Editar `html/fhirService.js`:

```javascript
// Línea 6-7: Configurar URL del servidor FHIR
const FHIR_BASE_URL = 'http://localhost:8080/fhir';  // HAPI FHIR local
// const FHIR_BASE_URL = 'https://your-fhir-server.com/fhir';  // Servidor remoto
```

### Opciones de Servidor FHIR

**Para Desarrollo/Pruebas:**
```javascript
// HAPI FHIR público de prueba
const FHIR_BASE_URL = 'http://hapi.fhir.org/baseR4';

// FHIR Server de prueba
const FHIR_BASE_URL = 'https://r4.smarthealthit.org';
```

**Para Producción:**
```javascript
// Azure FHIR Service
const FHIR_BASE_URL = 'https://your-workspace.azurehealthcareapis.com';

// AWS HealthLake
const FHIR_BASE_URL = 'https://your-datastore.healthlake.us-east-1.amazonaws.com/r4';
```

### Configurar Autenticación (Si es necesario)

Editar `html/fhirService.js`, función `getHeaders()`:

```javascript
function getHeaders() {
    return {
        'Content-Type': 'application/fhir+json',
        'Accept': 'application/fhir+json',
        // Descomentar para Bearer Token
        // 'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
    };
}
```

---

## 📖 Uso

### 1. Búsqueda de Paciente

1. **Ingresar Identificación** en el campo "Identificación del Paciente"
2. **Clic en "Buscar Paciente"**
3. Si existe, se cargan los datos automáticamente
4. Si no existe, el formulario queda listo para crear nuevo paciente

### 2. Registro de Datos del Paciente

**Datos Demográficos:**
- Nombre completo
- Fecha de nacimiento
- Género
- Teléfono, Email

**Datos Antropométricos:**
- Peso (kg)
- Talla (cm)
- Perímetro abdominal (cm)
- El sistema calcula automáticamente el IMC

### 3. Evaluación de Riesgo FINDRISC

Completar cuestionario:
- Edad
- Actividad física diaria (≥30 min)
- Consumo diario de frutas/verduras
- Uso de medicación antihipertensiva
- Historia de glucemia elevada
- Antecedentes familiares de diabetes

**El sistema calcula automáticamente:**
- Puntuación FINDRISC
- Porcentaje de riesgo a 10 años
- Categoría de riesgo
- Recomendaciones clínicas

### 4. Evaluación de Riesgo Framingham

Ingresar:
- Presión arterial sistólica (mmHg)
- Colesterol total (mg/dL)
- Colesterol HDL (mg/dL)
- ¿Fuma actualmente?
- ¿Tiene diabetes?

**El sistema calcula automáticamente:**
- Riesgo cardiovascular a 10 años
- Categoría de riesgo
- Recomendaciones terapéuticas

### 5. Revisar Resultados y Recomendaciones

El sistema muestra:
- Alertas codificadas por color (verde/amarillo/rojo)
- Recomendaciones específicas según cada escala
- Guías para intervención y seguimiento

### 6. Guardar en FHIR Server

**Opción 1: Enviar a Servidor FHIR**
- Clic en "Guardar en FHIR Server"
- Genera Bundle de transacción completo
- Envía a servidor configurado (GET/POST/PUT automático)

**Opción 2: Exportar JSON Local**
- Clic en "Exportar JSON"
- Descarga archivo Bundle con toda la información
- Útil para respaldo o importación posterior

---

## 📁 Estructura del Proyecto

```
meta-cardio/
│
├── index.html                          # Página principal
├── README.md                           # Este archivo
├── DOCUMENTACION-TECNICA.md            # Documentación técnica completa
├── Recursos.txt                        # Referencias adicionales
│
├── css/
│   └── styles.css                      # Estilos personalizados
│
├── html/
│   ├── calculadora.jsx                 # Componente React principal
│   └── fhirService.js                  # Servicio de API FHIR
│
├── FHIR/
│   ├── Bundle-Transaction-Complete.json          # Bundle de transacción ejemplo
│   ├── Composition-MetaCardio-Complete.json      # Composition ejemplo
│   ├── Observation-BMI.json                      # Observación IMC
│   ├── Observation-FINDRISC.json                 # Observación FINDRISC
│   ├── Observation-Framingham.json               # Observación Framingham
│   ├── Observation-Waist.json                    # Observación perímetro
│   │
│   ├── Bundle/
│   │   └── Bundle-Patients.json                  # Bundle de búsqueda
│   │
│   └── Patient/
│       ├── patient-meta-cardio.json              # Paciente ejemplo
│       ├── pat-0009.json                         # Paciente 1
│       └── pat-0010.json                         # Paciente 2
│
└── wireframes/                         # (Por crear) Mockups de interfaces
```

---

## 🩺 Recursos FHIR

### Patient (Paciente)

```json
{
  "resourceType": "Patient",
  "identifier": [{
    "system": "http://hospital.example.org/patients",
    "value": "123456789"
  }],
  "name": [{
    "use": "official",
    "family": "Apellido",
    "given": ["Nombre"]
  }],
  "gender": "male",
  "birthDate": "1980-01-01",
  "telecom": [
    {"system": "phone", "value": "555-1234"},
    {"system": "email", "value": "paciente@example.com"}
  ]
}
```

### Observation (Observación)

**IMC (LOINC: 39156-5)**
```json
{
  "resourceType": "Observation",
  "status": "final",
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "vital-signs"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "39156-5",
      "display": "Body mass index (BMI)"
    }]
  },
  "subject": {"reference": "Patient/123"},
  "effectiveDateTime": "2026-02-23T10:00:00Z",
  "valueQuantity": {
    "value": 28.5,
    "unit": "kg/m2",
    "system": "http://unitsofmeasure.org",
    "code": "kg/m2"
  }
}
```

**FINDRISC (LOINC: 80562-2)**
```json
{
  "resourceType": "Observation",
  "status": "final",
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "survey"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "80562-2",
      "display": "Diabetes risk score (FINDRISC)"
    }]
  },
  "subject": {"reference": "Patient/123"},
  "valueQuantity": {
    "value": 15,
    "unit": "points"
  },
  "interpretation": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
      "code": "H",
      "display": "High"
    }]
  }]
}
```

### Composition (Documento Clínico)

```json
{
  "resourceType": "Composition",
  "status": "final",
  "type": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "34117-2",
      "display": "History and physical note"
    }]
  },
  "subject": {"reference": "Patient/123"},
  "date": "2026-02-23T10:00:00Z",
  "author": [{"display": "Dr. MetaCardio System"}],
  "title": "Evaluación de Riesgo Cardiovascular y Metabólico - MetaCardio",
  "section": [
    {
      "title": "Riesgo de Diabetes Tipo 2 (FINDRISC)",
      "code": {"text": "FINDRISC Assessment"},
      "entry": [{"reference": "Observation/findrisc-001"}]
    },
    {
      "title": "Riesgo Cardiovascular (Framingham)",
      "code": {"text": "Framingham Risk Score"},
      "entry": [{"reference": "Observation/framingham-001"}]
    },
    {
      "title": "Índice de Masa Corporal",
      "code": {"text": "Body Mass Index"},
      "entry": [{"reference": "Observation/bmi-001"}]
    },
    {
      "title": "Perímetro Abdominal",
      "code": {"text": "Waist Circumference"},
      "entry": [{"reference": "Observation/waist-001"}]
    }
  ]
}
```

### Bundle (Transacción)

```json
{
  "resourceType": "Bundle",
  "type": "transaction",
  "entry": [
    {
      "fullUrl": "Patient/123",
      "resource": { /* Patient resource */ },
      "request": {
        "method": "POST",
        "url": "Patient",
        "ifNoneExist": "identifier=123456789"
      }
    },
    {
      "resource": { /* Observation BMI */ },
      "request": {
        "method": "POST",
        "url": "Observation"
      }
    },
    {
      "resource": { /* Observation FINDRISC */ },
      "request": {
        "method": "POST",
        "url": "Observation"
      }
    },
    {
      "resource": { /* Composition */ },
      "request": {
        "method": "POST",
        "url": "Composition"
      }
    }
  ]
}
```

---

## 🔌 API Reference

Ver archivo `html/fhirService.js` para implementación completa.

### Funciones Principales

#### `searchPatient(identifier)`
Busca un paciente por identificación.
```javascript
const result = await FHIRService.searchPatient('123456789');
// Returns: {success: true, patient: {...}} o {success: false, error: '...'}
```

#### `createPatient(patientData)`
Crea un nuevo paciente.
```javascript
const patientData = {
    identifier: '123456789',
    given: 'Juan',
    family: 'Pérez',
    gender: 'male',
    birthDate: '1980-01-01',
    phone: '555-1234',
    email: 'juan@example.com'
};
const result = await FHIRService.createPatient(patientData);
```

#### `updatePatient(patientId, patientData)`
Actualiza un paciente existente.
```javascript
const result = await FHIRService.updatePatient('Patient/123', updatedData);
```

#### `createObservation(observationData)`
Crea una observación (IMC, FINDRISC, Framingham, perímetro).
```javascript
const observation = await FHIRService.createObservation({
    patientId: 'Patient/123',
    code: '39156-5',
    display: 'Body mass index',
    value: 28.5,
    unit: 'kg/m2'
});
```

#### `createComposition(compositionData)`
Crea un documento clínico estructurado.
```javascript
const composition = await FHIRService.createComposition({
    patientId: 'Patient/123',
    sections: [...]
});
```

#### `createTransactionBundle(bundleData)`
Crea y envía un Bundle de transacción completo.
```javascript
const bundle = await FHIRService.createTransactionBundle({
    patient: {...},
    observations: [...],
    composition: {...}
});
```

---

## 📚 Referencias Bibliográficas

### Escalas de Riesgo

1. **Lindström J, Tuomilehto J.** The Diabetes Risk Score: A practical tool to predict type 2 diabetes risk. *Diabetes Care.* 2003;26(3):725-731. DOI: 10.2337/diacare.26.3.725

2. **D'Agostino RB Sr, Vasan RS, Pencina MJ, et al.** General cardiovascular risk profile for use in primary care: the Framingham Heart Study. *Circulation.* 2008;117(6):743-753. DOI: 10.1161/CIRCULATIONAHA.107.699579

3. **National Cholesterol Education Program (NCEP).** Third Report on Detection, Evaluation, and Treatment of High Blood Cholesterol in Adults (Adult Treatment Panel III). *Circulation.* 2002;106(25):3143-3421.

4. **World Health Organization.** Obesity: preventing and managing the global epidemic. WHO Technical Report Series 894. Geneva: WHO, 2000.

### Guías Clínicas

5. **American Diabetes Association.** Standards of Medical Care in Diabetes—2023. *Diabetes Care.* 2023;46(Supplement 1):S1-S291.

6. **Arnett DK, Blumenthal RS, Albert MA, et al.** 2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease. *Circulation.* 2019;140(11):e596-e646.

7. **European Society of Cardiology.** 2021 ESC Guidelines on cardiovascular disease prevention in clinical practice. *Eur Heart J.* 2021;42(34):3227-3337.

### Estándares de Interoperabilidad

8. **HL7 International.** FHIR Release 4 (R4) Specification. http://hl7.org/fhir/R4/

9. **Regenstrief Institute.** LOINC - Logical Observation Identifiers Names and Codes. https://loinc.org

10. **SNOMED International.** SNOMED CT. https://www.snomed.org

### Criterios de Síndrome Metabólico

11. **Alberti KG, Eckel RH, Grundy SM, et al.** Harmonizing the metabolic syndrome: a joint interim statement. *Circulation.* 2009;120(16):1640-1645.

12. **International Diabetes Federation.** The IDF consensus worldwide definition of the metabolic syndrome. Brussels: IDF, 2006.

---

## ⚖️ Licencia y Responsabilidad

### Propósito Académico

Este proyecto fue desarrollado como **proyecto integrador académico** en el contexto de estudios de posgrado en salud digital e interoperabilidad en salud.

### Uso Permitido

✅ Educación e investigación  
✅ Demostración de conceptos FHIR  
✅ Proyectos académicos  
✅ Base para desarrollo de aplicaciones reales (con validación adicional)

### Uso NO Permitido (Sin Validación Adicional)

❌ Toma de decisiones clínicas reales sin supervisión  
❌ Reemplazo de evaluación médica profesional  
❌ Uso en producción sin certificación regulatoria  
❌ Aplicación directa en pacientes sin validación clínica

### Requisitos para Uso Clínico

Si desea implementar este sistema en un entorno clínico real, se requiere:

1. **Validación Clínica**
   - Estudios de validación en población objetivo
   - Comparación con estándares de oro
   - Análisis de sensibilidad y especificidad

2. **Cumplimiento Regulatorio**
   - FDA (Estados Unidos)
   - INVIMA (Colombia)
   - EMA (Europa)
   - Autoridad sanitaria local correspondiente

3. **Certificaciones de Seguridad**
   - HIPAA (privacidad de datos de salud - USA)
   - GDPR (protección de datos - Europa)
   - Ley 1581 de 2012 (Protección de datos - Colombia)
   - ISO 27001 (Seguridad de la información)
   - ISO 13485 (Dispositivos médicos)

4. **Auditorías**
   - Seguridad de la información
   - Pruebas de penetración
   - Validación de algoritmos
   - Revisión por profesionales médicos

### Descargo de Responsabilidad

**IMPORTANTE:** Los cálculos y recomendaciones proporcionados por este software son herramientas de apoyo clínico y NO sustituyen el juicio profesional médico. Las decisiones clínicas deben ser tomadas por profesionales de la salud calificados considerando el contexto completo del paciente.

Los desarrolladores no se hacen responsables por:
- Decisiones clínicas tomadas basándose exclusivamente en este software
- Daños derivados del uso inadecuado de la aplicación
- Errores en la interpretación de resultados
- Uso en producción sin las validaciones requeridas

### Licencia MIT

```
MIT License

Copyright (c) 2026 TIS Health

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Contacto

**Proyecto:** MetaCardio - mHealth Solution  
**Desarrollador:** TIS Health  
**Año:** 2026  
**Versión:** 1.0.0  

**Repositorio GitHub:** https://github.com/tishealth/meta-cardio  
**Documentación:** Ver `DOCUMENTACION-TECNICA.md`  
**Reporte de Issues:** https://github.com/tishealth/meta-cardio/issues

---

## 🙏 Agradecimientos

Este proyecto fue posible gracias a:

- **HL7 International** por el estándar FHIR
- **Regenstrief Institute** por LOINC
- **SNOMED International** por SNOMED-CT
- **Framingham Heart Study** por sus contribuciones a la medicina cardiovascular
- **Finnish Diabetes Prevention Study** por la escala FINDRISC
- La comunidad de desarrolladores de salud digital

---

## 📝 Historial de Versiones

### v1.0.0 (Febrero 2026)
- ✅ Implementación inicial
- ✅ CRUD de pacientes con FHIR R4
- ✅ Calculadoras FINDRISC y Framingham
- ✅ Alertas y recomendaciones clínicas
- ✅ Bundle de transacción completo
- ✅ Exportación JSON local
- ✅ Documentación técnica completa
- ✅ Interfaz web responsive
- ✅ Integración con LOINC y SNOMED-CT

---

**¡Gracias por usar MetaCardio!**

Para más información, consultar `DOCUMENTACION-TECNICA.md` o visitar el repositorio del proyecto.
