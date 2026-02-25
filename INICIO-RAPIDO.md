# 🚀 GUÍA DE INICIO RÁPIDO - MetaCardio

## ✅ Verificación de Dependencias

### Dependencias Incluidas (Vía CDN - No requiere instalación)
El proyecto está configurado para funcionar **directamente sin instalación de paquetes**:

- ✅ **React 18** - Cargado desde unpkg.com
- ✅ **ReactDOM 18** - Cargado desde unpkg.com  
- ✅ **Babel Standalone** - Transpilación JSX en navegador
- ✅ **Tailwind CSS** - Framework CSS vía CDN
- ✅ **Lucide Icons** - Iconos desde unpkg.com

**No necesitas ejecutar `npm install`**. Todo está listo para funcionar.

---

## ⚡ Inicio Rápido en 3 Pasos

### Paso 1: Verificar Ubicación del Proyecto
Tu proyecto ya está en: `d:\xampp\htdocs\meta-cardio`

### Paso 2: Iniciar Servidor Web

#### Opción A: Con XAMPP (Recomendado para Windows)
```
1. Abrir "XAMPP Control Panel"
2. Clic en botón "Start" junto a "Apache"
3. Esperar a que el estado cambie a verde
```

#### Opción B: Con Python (Alternativa)
```powershell
# Abrir PowerShell o CMD en la carpeta del proyecto
cd d:\xampp\htdocs\meta-cardio
python -m http.server 8000
```

### Paso 3: Abrir en Navegador

**Con XAMPP:**
```
http://localhost/meta-cardio/index.html
```

**Con Python:**
```
http://localhost:8000/index.html
```

---

## 📋 Checklist de Archivos Importantes

```
✅ index.html                           - Página principal
✅ html/calculadora.jsx                 - Componente React
✅ html/fhirService.js                  - API FHIR
✅ css/styles.css                       - Estilos
✅ README.md                            - Documentación completa
✅ DOCUMENTACION-TECNICA.md             - Referencias clínicas
✅ WIREFRAMES.md                        - Mockups de UI
✅ RESUMEN-PROYECTO.md                  - Resumen ejecutivo
✅ FHIR/*.json                          - Ejemplos de recursos
```

---

## 🔧 Configuración FHIR Server (Opcional)

Si quieres conectar a un servidor FHIR real:

1. Abrir: `html/fhirService.js`
2. Buscar línea 6-7
3. Cambiar URL:

```javascript
// Para servidor de prueba público:
const FHIR_BASE_URL = 'http://hapi.fhir.org/baseR4';

// Para HAPI FHIR local:
const FHIR_BASE_URL = 'http://localhost:8080/fhir';
```

---

## 📖 Uso Básico de la Aplicación

### 1. Buscar Paciente
```
- Ingresar ID del paciente
- Clic en "Buscar Paciente"
- Si existe: Se cargan datos
- Si no existe: Formulario vacío para crear nuevo
```

### 2. Completar Datos
```
- Datos demográficos (nombre, edad, género)
- Peso y talla (calcula IMC automáticamente)
- Perímetro abdominal
```

### 3. Cuestionario FINDRISC
```
- Responder preguntas sobre estilo de vida
- El sistema calcula riesgo automáticamente
- Ver alertas y recomendaciones
```

### 4. Evaluación Framingham
```
- Ingresar presión arterial
- Colesterol total y HDL
- Tabaquismo, diabetes
- Ver riesgo cardiovascular calculado
```

### 5. Guardar Resultados
```
Opción A: Guardar en FHIR Server
- Clic en "Guardar en FHIR Server"
- Envía Bundle de transacción completo

Opción B: Exportar JSON
- Clic en "Exportar JSON"
- Descarga archivo local
```

---

## 🎨 Interpretación de Alertas

### Código de Colores

**🟢 VERDE - Riesgo Bajo**
- Mantener estilos de vida saludables
- Control cada 2-5 años

**🟡 AMARILLO - Riesgo Moderado**
- Intervención en estilo de vida
- Control cada 6-12 meses

**🔴 ROJO - Riesgo Alto**
- Derivación médica prioritaria
- Iniciar tratamiento
- Control mensual

---

## 📚 Documentación Disponible

| Archivo | Descripción |
|---------|-------------|
| [README.md](README.md) | Documentación completa del proyecto |
| [DOCUMENTACION-TECNICA.md](DOCUMENTACION-TECNICA.md) | Referencias clínicas y escalas |
| [WIREFRAMES.md](WIREFRAMES.md) | Mockups de interfaces |
| [RESUMEN-PROYECTO.md](RESUMEN-PROYECTO.md) | Resumen ejecutivo |
| [INICIO-RAPIDO.md](INICIO-RAPIDO.md) | Este archivo |

---

## ❓ Solución de Problemas Comunes

### Problema: No carga la página
**Solución:**
```
1. Verificar que Apache está activo (XAMPP)
2. Revisar URL: http://localhost/meta-cardio/index.html
3. Probar con otro navegador
```

### Problema: Error de CORS
**Solución:**
```
No abrir index.html directamente desde el explorador.
Usar servidor web (XAMPP o Python).
```

### Problema: No se conecta a FHIR Server
**Solución:**
```
1. Verificar URL en html/fhirService.js
2. Usar servidor de prueba público:
   http://hapi.fhir.org/baseR4
3. La aplicación puede usarse sin servidor FHIR
   (exportar JSON local)
```

### Problema: Cálculos no aparecen
**Solución:**
```
1. Verificar que todos los campos requeridos (*) estén llenos
2. Abrir consola del navegador (F12) para ver errores
3. Recargar página (Ctrl+F5)
```

---

## 🎯 Casos de Uso de Ejemplo

### Caso 1: Paciente con Riesgo Alto de Diabetes

```
Datos del Paciente:
- Edad: 55 años
- Peso: 85 kg, Talla: 165 cm (IMC: 31.2)
- Perímetro: 105 cm
- No hace ejercicio
- No come frutas/verduras diario
- Toma antihipertensivos
- Padre con diabetes

Resultado FINDRISC: 18 puntos → RIESGO ALTO (33%)

Recomendaciones:
✓ Derivación prioritaria
✓ PTOG o HbA1c
✓ Programa intensivo estilo de vida
```

### Caso 2: Paciente con Riesgo CV Intermedio

```
Datos del Paciente:
- Edad: 62 años, Hombre
- PA: 145 mmHg (con tratamiento)
- Col Total: 240 mg/dL
- HDL: 42 mg/dL
- No fuma
- No diabetes

Resultado Framingham: 14% → RIESGO INTERMEDIO

Recomendaciones:
✓ Considerar estatinas
✓ Control PA estricto <130/80
✓ Seguimiento cada 3-6 meses
```

---

## 🔗 Enlaces Útiles

### Servidores FHIR de Prueba
- HAPI FHIR: http://hapi.fhir.org/baseR4
- SMART Health IT: https://r4.smarthealthit.org

### Estándares y Terminología
- HL7 FHIR R4: http://hl7.org/fhir/R4/
- LOINC: https://loinc.org
- SNOMED CT: https://www.snomed.org

### Guías Clínicas
- ADA Diabetes: https://diabetesjournals.org/care
- AHA Cardiovascular: https://www.ahajournals.org/
- ESC Guidelines: https://www.escardio.org/Guidelines

---

## 📊 Códigos LOINC Utilizados

| Código | Descripción |
|--------|-------------|
| 39156-5 | Body mass index (BMI) |
| 8280-0 | Waist Circumference |
| 80562-2 | Diabetes risk score (FINDRISC) |
| 80945-9 | Framingham cardiovascular disease 10-year risk |

---

## ✅ Requisitos del Sistema

### Mínimos
- Windows 7+ / macOS 10.12+ / Linux
- Servidor web (Apache/Python/Node.js)
- Navegador moderno (Chrome 90+, Firefox 88+, Safari 14+)
- JavaScript habilitado

### Recomendados
- Windows 10/11
- XAMPP 8.0+
- Chrome 120+ o Edge 120+
- Resolución mínima: 1024x768

---

## 🎓 Propósito Académico

Este proyecto es parte de un **Proyecto Integrador** en:
- Especialización en Salud Digital
- Interoperabilidad en Salud HL7 FHIR R4
- Sistemas de Información en Salud

**NO usar para decisiones clínicas reales sin validación adicional.**

---

## 📞 Contacto y Soporte

**Proyecto:** MetaCardio v1.0.0  
**Desarrollador:** TIS Health  
**Año:** 2026  
**Licencia:** MIT (Propósito educativo)

---

## 🎉 ¡Listo para Usar!

Ya puedes:
1. ✅ Iniciar el servidor web
2. ✅ Abrir la aplicación en el navegador
3. ✅ Probar con pacientes de ejemplo
4. ✅ Calcular riesgos FINDRISC y Framingham
5. ✅ Exportar resultados en formato JSON FHIR

**¡Disfruta explorando MetaCardio!** 🫀

---

*Última actualización: Febrero 23, 2026*
