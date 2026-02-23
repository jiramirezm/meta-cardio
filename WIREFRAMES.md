# 🎨 MetaCardio - Wireframes y Mockups de Interfaces

## Documento de Diseño de Interfaz Gráfica de Usuario (GUI)

**Proyecto:** MetaCardio - Solución mHealth para Evaluación de Riesgo Cardiovascular y Metabólico  
**Versión:** 1.0.0  
**Fecha:** Febrero 23, 2026  
**Autor:** TIS Health  

---

## Índice

1. [Introducción](#1-introducción)
2. [Principios de Diseño](#2-principios-de-diseño)
3. [Paleta de Colores](#3-paleta-de-colores)
4. [Wireframes de Bajo Nivel](#4-wireframes-de-bajo-nivel)
5. [Mockups de Alta Fidelidad](#5-mockups-de-alta-fidelidad)
6. [Flujos de Usuario](#6-flujos-de-usuario)
7. [Componentes de UI](#7-componentes-de-ui)
8. [Responsive Design](#8-responsive-design)
9. [Accesibilidad](#9-accesibilidad)

---

## 1. Introducción

Este documento presenta los wireframes y mockups de la interfaz de usuario de **MetaCardio**, una aplicación web para profesionales de la salud que permite calcular el riesgo cardiovascular y metabólico de pacientes, siguiendo estándares de interoperabilidad FHIR R4.

### Objetivos de Diseño

- ✅ **Usabilidad**: Interfaz intuitiva para profesionales de la salud
- ✅ **Claridad**: Presentación clara de riesgos y recomendaciones
- ✅ **Eficiencia**: Flujo de trabajo optimizado para entorno clínico
- ✅ **Seguridad**: Indicadores visuales de niveles de riesgo
- ✅ **Accesibilidad**: Cumplimiento con WCAG 2.1 AA
- ✅ **Responsive**: Adaptación a desktop, tablet y móvil

---

## 2. Principios de Diseño

### 2.1. Material Design & Clean UI

- Uso de espacios en blanco para reducir carga cognitiva
- Jerarquía visual clara mediante tipografía y color
- Sombras sutiles para profundidad
- Iconografía consistente (Lucide Icons)

### 2.2. Color como Información

- **Verde**: Riesgo bajo, acciones positivas
- **Amarillo/Naranja**: Riesgo moderado, advertencias
- **Rojo**: Riesgo alto, alertas críticas
- **Azul**: Información neutral, acciones primarias

### 2.3. Progressive Disclosure

- Mostrar información relevante en cada paso
- Evitar abrumar con todos los datos a la vez
- Expandir detalles bajo demanda

---

## 3. Paleta de Colores

### 3.1. Colores Principales

```
┌─────────────────────────────────────────┐
│ PRIMARY (Azul)                          │
│ #3B82F6 (Blue-500)                      │
│ Uso: Botones principales, enlaces       │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ SECONDARY (Gris)                        │
│ #6B7280 (Gray-500)                      │
│ Uso: Texto secundario, bordes           │
└─────────────────────────────────────────┘
```

### 3.2. Colores de Estado (Riesgo)

```
┌────────────────────────────────────────┐
│ ✅ SUCCESS (Verde) - Riesgo BAJO        │
│ #10B981 (Green-500)                    │
│ Background: #D1FAE5 (Green-100)        │
│ Border: #6EE7B7 (Green-300)            │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│ ⚠️ WARNING (Naranja) - Riesgo MODERADO │
│ #F59E0B (Amber-500)                    │
│ Background: #FEF3C7 (Amber-100)        │
│ Border: #FCD34D (Amber-300)            │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│ ❗ DANGER (Rojo) - Riesgo ALTO         │
│ #EF4444 (Red-500)                      │
│ Background: #FEE2E2 (Red-100)          │
│ Border: #FCA5A5 (Red-300)              │
└────────────────────────────────────────┘
```

### 3.3. Colores Neutrales

```
Gray-50:  #F9FAFB  (Fondos)
Gray-100: #F3F4F6  (Fondos secundarios)
Gray-200: #E5E7EB  (Bordes)
Gray-500: #6B7280  (Texto secundario)
Gray-700: #374151  (Texto principal)
Gray-900: #111827  (Títulos)
```

---

## 4. Wireframes de Bajo Nivel

### 4.1. Pantalla Principal - Vista Desktop

```
┌────────────────────────────────────────────────────────────────┐
│  [💙 Logo] MetaCardio                    [FHIR R4] [SNOMED-CT] │
│  Evaluación de Riesgo Cardiovascular y Metabólico              │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  1️⃣ BÚSQUEDA Y REGISTRO DE PACIENTE                      │ │
│  │                                                           │ │
│  │  Identificación: [____________]  [🔍 Buscar]             │ │
│  │                                                           │ │
│  │  ┌─ Datos Demográficos ──────────────────────────────┐  │ │
│  │  │ Nombre:   [____________________________]          │  │ │
│  │  │ Apellido: [____________________________]          │  │ │
│  │  │ Fecha de Nacimiento: [__/__/____]  Edad: [__]    │  │ │
│  │  │ Género:   (•) M  ( ) F  ( ) Otro                  │  │ │
│  │  │ Teléfono: [______________]  Email: [___________]  │  │ │
│  │  └───────────────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  2️⃣ DATOS ANTROPOMÉTRICOS                                │ │
│  │                                                           │ │
│  │  Peso (kg):    [____]    Talla (cm):     [____]         │ │
│  │  IMC:  [ 28.5 kg/m² ]  ⚠️ SOBREPESO                     │ │
│  │                                                           │ │
│  │  Perímetro Abdominal: [____] cm  ⚠️ RIESGO AUMENTADO    │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  3️⃣ EVALUACIÓN FINDRISC - Riesgo de Diabetes Tipo 2     │ │
│  │                                                           │ │
│  │  ☑️ ¿Actividad física ≥30 min/día?     ( ) Sí  (•) No   │ │
│  │  ☑️ ¿Consume frutas/verduras diario?   ( ) Sí  (•) No   │ │
│  │  ☑️ ¿Toma medicación antihipertensiva? ( ) Sí  (•) No   │ │
│  │  ☑️ ¿Ha tenido glucemia elevada?       ( ) Sí  (•) No   │ │
│  │  ☑️ Antecedentes familiares diabetes:                    │ │
│  │     ( ) No  ( ) Sí (abuelos/tíos)  (•) Sí (padres/herm) │ │
│  │                                                           │ │
│  │  ┌────────── RESULTADO ─────────┐                        │ │
│  │  │ Puntuación: 15 puntos        │  ⚠️                   │ │
│  │  │ Riesgo a 10 años: 33%        │  RIESGO ALTO          │ │
│  │  │ Categoría: ALTO              │                        │ │
│  │  └──────────────────────────────┘                        │ │
│  │                                                           │ │
│  │  📋 Recomendaciones:                                      │ │
│  │  • Derivación a consulta médica prioritaria              │ │
│  │  • Realizar PTOG o HbA1c                                 │ │
│  │  • Iniciar programa intensivo cambio estilo de vida      │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  4️⃣ EVALUACIÓN FRAMINGHAM - Riesgo Cardiovascular        │ │
│  │                                                           │ │
│  │  PA Sistólica: [___] mmHg  ☑️ Toma antihipertensivos    │ │
│  │  Col. Total:   [___] mg/dL                               │ │
│  │  Col. HDL:     [___] mg/dL                               │ │
│  │  ☑️ ¿Fuma actualmente?         ( ) Sí  (•) No           │ │
│  │  ☑️ ¿Tiene diabetes?            ( ) Sí  (•) No           │ │
│  │                                                           │ │
│  │  ┌────────── RESULTADO ─────────┐                        │ │
│  │  │ Riesgo CV a 10 años: 18%     │  ⚠️                   │ │
│  │  │ Categoría: INTERMEDIO        │  RIESGO INTERMEDIO    │ │
│  │  └──────────────────────────────┘                        │ │
│  │                                                           │ │
│  │  📋 Recomendaciones:                                      │ │
│  │  • Considerar inicio de estatinas si LDL >130 mg/dL      │ │
│  │  • Control PA estricto (<130/80 mmHg)                    │ │
│  │  • Evaluación cada 3-6 meses                             │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  [💾 Guardar en FHIR Server]  [📥 Exportar JSON]        │ │
│  │  [🔄 Limpiar Formulario]      [📄 Imprimir Reporte]     │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│  © 2026 TIS Health | Proyecto Integrador | FHIR R4 Compatible │
└────────────────────────────────────────────────────────────────┘
```

---

### 4.2. Modal de Búsqueda de Paciente

```
┌──────────────────────────────────────────┐
│  🔍 Buscar Paciente                      │
├──────────────────────────────────────────┤
│                                          │
│  Identificación: [__________] [Buscar]  │
│                                          │
│  ─────────────────────────────           │
│                                          │
│  Resultados:                             │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │ 👤 Juan Pérez García               │ │
│  │    ID: 123456789                   │ │
│  │    Edad: 45 años | M               │ │
│  │    [✅ Seleccionar]                 │ │
│  └────────────────────────────────────┘ │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │ 👤 Juan Pérez Martínez             │ │
│  │    ID: 987654321                   │ │
│  │    Edad: 52 años | M               │ │
│  │    [✅ Seleccionar]                 │ │
│  └────────────────────────────────────┘ │
│                                          │
│  [❌ Cancelar]  [➕ Crear Nuevo]        │
│                                          │
└──────────────────────────────────────────┘
```

---

### 4.3. Tarjeta de Alerta de Riesgo

```
┌────────────────────────────────────────────┐
│  ⚠️ ALERTA: RIESGO ALTO                    │
├────────────────────────────────────────────┤
│                                            │
│  Riesgo de Diabetes Tipo 2 (FINDRISC)     │
│                                            │
│  Puntuación: 15 puntos                     │
│  Probabilidad a 10 años: 33%               │
│                                            │
│  📋 Acciones Recomendadas:                 │
│  ✓ Derivación a endocrinología            │
│  ✓ Prueba de tolerancia oral a glucosa    │
│  ✓ HbA1c (hemoglobina glicosilada)        │
│  ✓ Programa intensivo de estilo de vida   │
│                                            │
│  📅 Próximo control: En 3 meses            │
│                                            │
└────────────────────────────────────────────┘
```

---

## 5. Mockups de Alta Fidelidad

### 5.1. Pantalla de Inicio (Desktop)

```
╔════════════════════════════════════════════════════════════════════╗
║  [💙] MetaCardio     Evaluación de Riesgo CV y Metabólico         ║
║                                    [FHIR R4] [SNOMED-CT] [LOINC]  ║
╠════════════════════════════════════════════════════════════════════╣
║                                                                    ║
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  🔍 BÚSQUEDA DE PACIENTE                                      │ ║
║  │                                                               │ ║
║  │  Identificación del Paciente                                 │ ║
║  │  ┌────────────────────────────────┐  ┌──────────────────┐   │ ║
║  │  │ 123456789                      │  │ 🔍 Buscar        │   │ ║
║  │  └────────────────────────────────┘  └──────────────────┘   │ ║
║  │                                                               │ ║
║  │  💡 Si el paciente ya existe, se cargarán sus datos         │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
║                                                                    ║
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  👤 DATOS DEL PACIENTE                                        │ ║
║  │                                                               │ ║
║  │  ┌─ Información Demográfica ────────────────────────────┐   │ ║
║  │  │                                                        │   │ ║
║  │  │  Nombre(s) *                    Apellido(s) *         │   │ ║
║  │  │  ┌───────────────────┐          ┌──────────────────┐  │   │ ║
║  │  │  │ Juan Carlos       │          │ Pérez García     │  │   │ ║
║  │  │  └───────────────────┘          └──────────────────┘  │   │ ║
║  │  │                                                        │   │ ║
║  │  │  Fecha de Nacimiento *          Género *              │   │ ║
║  │  │  ┌──┬──┬─────┐                  ┌─────────────────┐  │   │ ║
║  │  │  │15│01│1980 │ (45 años)        │ ⚫ Masculino▾   │  │   │ ║
║  │  │  └──┴──┴─────┘                  └─────────────────┘  │   │ ║
║  │  │                                                        │   │ ║
║  │  │  Teléfono                       Email                 │   │ ║
║  │  │  ┌───────────────────┐          ┌──────────────────┐  │   │ ║
║  │  │  │ +57 300 1234567   │          │juan@example.com  │  │   │ ║
║  │  │  └───────────────────┘          └──────────────────┘  │   │ ║
║  │  │                                                        │   │ ║
║  │  └────────────────────────────────────────────────────────┘   │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
║                                                                    ║
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  📏 MEDICIONES ANTROPOMÉTRICAS                                │ ║
║  │                                                               │ ║
║  │  Peso (kg) *                             Talla (cm) *        │ ║
║  │  ┌──────────────┐                        ┌──────────────┐   │ ║
║  │  │ 75.5         │                        │ 165          │   │ ║
║  │  └──────────────┘                        └──────────────┘   │ ║
║  │                                                               │ ║
║  │  ╭─────────────────────────────────────────────────────────╮ │ ║
║  │  │  📊 IMC Calculado: 27.7 kg/m²                           │ │ ║
║  │  │  ⚠️  Clasificación: SOBREPESO                           │ │ ║
║  │  │  💡 Riesgo de comorbilidades: Aumentado                │ │ ║
║  │  ╰─────────────────────────────────────────────────────────╯ │ ║
║  │                                                               │ ║
║  │  Perímetro Abdominal (cm) *                                  │ ║
║  │  ┌──────────────┐                                            │ ║
║  │  │ 95           │                                            │ ║
║  │  └──────────────┘                                            │ ║
║  │                                                               │ ║
║  │  ╭─────────────────────────────────────────────────────────╮ │ ║
║  │  │  ⚠️  Hombre > 94cm: RIESGO AUMENTADO                    │ │ ║
║  │  │  💡 Indicador de adiposidad visceral                    │ │ ║
║  │  ╰─────────────────────────────────────────────────────────╯ │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
```

---

### 5.2. Sección FINDRISC (Expandida)

```
╔════════════════════════════════════════════════════════════════════╗
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  🔍 EVALUACIÓN FINDRISC                                       │ ║
║  │  Riesgo de Diabetes Tipo 2 a 10 años                         │ ║
║  │                                                               │ ║
║  │  ┌─ Cuestionario FINDRISC ──────────────────────────────┐   │ ║
║  │  │                                                        │   │ ║
║  │  │  1️⃣ ¿Realiza actividad física ≥ 30 minutos/día?       │   │ ║
║  │  │     ⚪ Sí (0 pts)     ⚫ No (2 pts)                    │   │ ║
║  │  │                                                        │   │ ║
║  │  │  2️⃣ ¿Consume frutas/verduras diariamente?             │   │ ║
║  │  │     ⚪ Sí (0 pts)     ⚫ No (1 pt)                     │   │ ║
║  │  │                                                        │   │ ║
║  │  │  3️⃣ ¿Toma medicación para la presión arterial?        │   │ ║
║  │  │     ⚪ No (0 pts)     ⚫ Sí (2 pts)                    │   │ ║
║  │  │                                                        │   │ ║
║  │  │  4️⃣ ¿Ha tenido glucemia elevada alguna vez?           │   │ ║
║  │  │     ⚫ No (0 pts)     ⚪ Sí (5 pts)                    │   │ ║
║  │  │                                                        │   │ ║
║  │  │  5️⃣ Antecedentes familiares de diabetes:              │   │ ║
║  │  │     ⚪ No (0 pts)                                      │   │ ║
║  │  │     ⚪ Sí, abuelos/tíos/primos (3 pts)                │   │ ║
║  │  │     ⚫ Sí, padres/hermanos/hijos (5 pts)              │   │ ║
║  │  │                                                        │   │ ║
║  │  └────────────────────────────────────────────────────────┘   │ ║
║  │                                                               │ ║
║  │  ┌────────────────────────────────────────────────────────┐  │ ║
║  │  │  CÁLCULO AUTOMÁTICO                                    │  │ ║
║  │  │                                                        │  │ ║
║  │  │  Edad: 45 años → 2 puntos                             │  │ ║
║  │  │  IMC: 27.7 kg/m² (25-30) → 1 punto                    │  │ ║
║  │  │  Perímetro: 95 cm (94-102) → 3 puntos                 │  │ ║
║  │  │  Respuestas cuestionario → 10 puntos                  │  │ ║
║  │  │                                                        │  │ ║
║  │  │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │  │ ║
║  │  │  PUNTUACIÓN TOTAL: 16 PUNTOS                          │  │ ║
║  │  │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │  │ ║
║  │  └────────────────────────────────────────────────────────┘  │ ║
║  │                                                               │ ║
║  │  ╭─────────────────────────────────────────────────────────╮ │ ║
║  │  │  ⚠️  RESULTADO: RIESGO ALTO                             │ │ ║
║  │  │                                                         │ │ ║
║  │  │  Probabilidad de desarrollar DM2 a 10 años: 33%        │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ┌──────────────────────────────────────────────┐      │ │ ║
║  │  │  │  Bajo    Ligero   Moderado   Alto   Muy Alto │      │ │ ║
║  │  │  │  ░░░░░░░░░░░░░░░░░░░░░░░█████░░░░░░░░░░░░░░  │      │ │ ║
║  │  │  │  <7      7-11     12-14    15-20      >20    │      │ │ ║
║  │  │  └──────────────────────────────────────────────┘      │ │ ║
║  │  │                                                         │ │ ║
║  │  │  📋 RECOMENDACIONES CLÍNICAS:                           │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Derivación PRIORITARIA a consulta médica           │ │ ║
║  │  │  ✓ Solicitar Prueba de Tolerancia Oral a Glucosa     │ │ ║
║  │  │    (PTOG) o HbA1c                                     │ │ ║
║  │  │  ✓ Iniciar programa INTENSIVO de modificación         │ │ ║
║  │  │    de estilo de vida:                                 │ │ ║
║  │  │    • Reducción de peso 5-10%                          │ │ ║
║  │  │    • Actividad física 150 min/semana                  │ │ ║
║  │  │    • Dieta baja en azúcares simples                   │ │ ║
║  │  │  ✓ Seguimiento cada 3-6 meses                         │ │ ║
║  │  │                                                         │ │ ║
║  │  │  📖 Referencia: Lindström J et al. Diabetes Care 2003 │ │ ║
║  │  ╰─────────────────────────────────────────────────────────╯ │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
╚════════════════════════════════════════════════════════════════════╝
```

---

### 5.3. Sección Framingham (Expandida)

```
╔════════════════════════════════════════════════════════════════════╗
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  ❤️  EVALUACIÓN FRAMINGHAM                                    │ ║
║  │  Riesgo Cardiovascular a 10 años (Infarto, ACV, Muerte CV)   │ ║
║  │                                                               │ ║
║  │  ┌─ Factores de Riesgo ──────────────────────────────────┐  │ ║
║  │  │                                                         │  │ ║
║  │  │  Presión Arterial Sistólica (mmHg) *                   │  │ ║
║  │  │  ┌──────────────┐                                      │  │ ║
║  │  │  │ 145          │                                      │  │ ║
║  │  │  └──────────────┘                                      │  │ ║
║  │  │                                                         │  │ ║
║  │  │  ☑️ Toma medicación antihipertensiva                   │  │ ║
║  │  │                                                         │  │ ║
║  │  │  Colesterol Total (mg/dL) *                            │  │ ║
║  │  │  ┌──────────────┐                                      │  │ ║
║  │  │  │ 240          │                                      │  │ ║
║  │  │  └──────────────┘                                      │  │ ║
║  │  │                                                         │  │ ║
║  │  │  Colesterol HDL (mg/dL) *                              │  │ ║
║  │  │  ┌──────────────┐                                      │  │ ║
║  │  │  │ 42           │                                      │  │ ║
║  │  │  └──────────────┘                                      │  │ ║
║  │  │                                                         │  │ ║
║  │  │  ¿Fuma actualmente?                                    │  │ ║
║  │  │  ⚫ No     ⚪ Sí                                        │  │ ║
║  │  │                                                         │  │ ║
║  │  │  ¿Tiene diabetes mellitus?                             │  │ ║
║  │  │  ⚫ No     ⚪ Sí                                        │  │ ║
║  │  │                                                         │  │ ║
║  │  └─────────────────────────────────────────────────────────┘  │ ║
║  │                                                               │ ║
║  │  ╭─────────────────────────────────────────────────────────╮ │ ║
║  │  │  ⚠️  RESULTADO: RIESGO INTERMEDIO                       │ │ ║
║  │  │                                                         │ │ ║
║  │  │  Riesgo de Evento CV a 10 años: 14%                    │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ┌────────────────────────────────────────────┐        │ │ ║
║  │  │  │  Bajo         Intermedio          Alto     │        │ │ ║
║  │  │  │  ░░░░░░░░░░░░░████████░░░░░░░░░░░░░░░░░░  │        │ │ ║
║  │  │  │  <10%           10-20%             >20%    │        │ │ ║
║  │  │  └────────────────────────────────────────────┘        │ │ ║
║  │  │                                                         │ │ ║
║  │  │  📋 RECOMENDACIONES CLÍNICAS:                           │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Considerar inicio de ESTATINAS si:                 │ │ ║
║  │  │    • LDL >130 mg/dL                                    │ │ ║
║  │  │    • Síndrome metabólico presente                      │ │ ║
║  │  │    • Factores agravantes                               │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Meta de LDL: < 100 mg/dL                            │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Control ESTRICTO de presión arterial:              │ │ ║
║  │  │    • Meta: < 130/80 mmHg                               │ │ ║
║  │  │    • Ajustar medicación antihipertensiva               │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Modificación intensiva de estilo de vida:          │ │ ║
║  │  │    • Dieta DASH o mediterránea                         │ │ ║
║  │  │    • Ejercicio 150 min/semana                          │ │ ║
║  │  │    • Reducción de sodio <2.3g/día                      │ │ ║
║  │  │                                                         │ │ ║
║  │  │  ✓ Seguimiento cada 3-6 meses                          │ │ ║
║  │  │                                                         │ │ ║
║  │  │  📖 Referencia: D'Agostino RB et al.                   │ │ ║
║  │  │     Circulation 2008                                    │ │ ║
║  │  ╰─────────────────────────────────────────────────────────╯ │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
╚════════════════════════════════════════════════════════════════════╝
```

---

### 5.4. Botones de Acción

```
╔════════════════════════════════════════════════════════════════════╗
║  ╭──────────────────────────────────────────────────────────────╮ ║
║  │  ACCIONES                                                     │ ║
║  │                                                               │ ║
║  │  ┌────────────────────┐  ┌────────────────────┐             │ ║
║  │  │ 💾 Guardar en FHIR │  │ 📥 Exportar JSON   │             │ ║
║  │  │    Server          │  │    (Local)         │             │ ║
║  │  └────────────────────┘  └────────────────────┘             │ ║
║  │                                                               │ ║
║  │  ┌────────────────────┐  ┌────────────────────┐             │ ║
║  │  │ 🔄 Limpiar         │  │ 📄 Imprimir        │             │ ║
║  │  │    Formulario      │  │    Reporte         │             │ ║
║  │  └────────────────────┘  └────────────────────┘             │ ║
║  │                                                               │ ║
║  ╰──────────────────────────────────────────────────────────────╯ ║
╚════════════════════════════════════════════════════════════════════╝
```

---

### 5.5. Modal de Confirmación de Guardado

```
╔══════════════════════════════════════════════╗
║                                              ║
║     ✅ GUARDADO EXITOSO                      ║
║                                              ║
║  ┌──────────────────────────────────────┐   ║
║  │                                      │   ║
║  │  Los datos se han guardado           │   ║
║  │  exitosamente en el servidor FHIR.   │   ║
║  │                                      │   ║
║  │  📦 Bundle ID: Bundle/abc123def       │   ║
║  │  📝 Composition ID: Comp/xyz789       │   ║
║  │  👤 Patient ID: Patient/pat001        │   ║
║  │  📊 Observations: 4 recursos          │   ║
║  │                                      │   ║
║  └──────────────────────────────────────┘   ║
║                                              ║
║       ┌────────────────────┐                ║
║       │   Aceptar          │                ║
║       └────────────────────┘                ║
║                                              ║
╚══════════════════════════════════════════════╝
```

---

## 6. Flujos de Usuario

### 6.1. Flujo Principal: Evaluación Completa

```
INICIO
   │
   ├─→ [1] Ingresar Identificación del Paciente
   │
   ├─→ [2] Buscar Paciente (GET)
   │       ├─→ Existe? → Cargar datos
   │       └─→ No existe? → Formulario vacío
   │
   ├─→ [3] Completar/Actualizar Datos Demográficos
   │
   ├─→ [4] Ingresar Peso y Talla
   │       └─→ Sistema calcula IMC automáticamente
   │
   ├─→ [5] Ingresar Perímetro Abdominal
   │       └─→ Sistema evalúa riesgo automáticamente
   │
   ├─→ [6] Completar Cuestionario FINDRISC
   │       └─→ Sistema calcula riesgo DM2
   │             └─→ Muestra alertas y recomendaciones
   │
   ├─→ [7] Completar Evaluación Framingham
   │       └─→ Sistema calcula riesgo CV
   │             └─→ Muestra alertas y recomendaciones
   │
   ├─→ [8] Revisar Resultados Completos
   │
   ├─→ [9] Guardar:
   │       ├─→ Opción A: Enviar a FHIR Server
   │       │              ├─→ Crear Bundle de transacción
   │       │              ├─→ POST/PUT según exista paciente
   │       │              └─→ Confirmar guardado
   │       │
   │       └─→ Opción B: Exportar JSON local
   │                      └─→ Descargar archivo
   │
FIN
```

---

### 6.2. Flujo de Búsqueda de Paciente

```
Usuario ingresa ID → [Buscar] → GET /Patient?identifier=ID
                                       │
                                       ├─→ Encontrado: 1 resultado
                                       │   └─→ Cargar datos en formulario
                                       │
                                       ├─→ Encontrados: Múltiples resultados
                                       │   └─→ Mostrar modal de selección
                                       │       └─→ Usuario selecciona
                                       │           └─→ Cargar datos
                                       │
                                       └─→ No encontrado: 0 resultados
                                           └─→ Mensaje: "Paciente nuevo"
                                               └─→ Preparar para POST
```

---

### 6.3. Flujo de Guardado (FHIR Transaction Bundle)

```
Usuario clic [Guardar en FHIR Server]
   │
   ├─→ Validar datos requeridos
   │   └─→ ¿Completos? → Continuar
   │       └─→ ¿Faltan? → Mostrar errores
   │
   ├─→ Construir recursos FHIR:
   │   ├─→ Patient (POST si nuevo, PUT si existe)
   │   ├─→ Observation-BMI (POST)
   │   ├─→ Observation-Waist (POST)
   │   ├─→ Observation-FINDRISC (POST)
   │   ├─→ Observation-Framingham (POST)
   │   └─→ Composition (POST)
   │
   ├─→ Crear Bundle tipo "transaction"
   │
   ├─→ Enviar POST /fhir (Bundle)
   │   │
   │   ├─→ Éxito (200 OK)
   │   │   └─→ Mostrar modal confirmación
   │   │       └─→ IDs de recursos creados
   │   │
   │   └─→ Error (4xx/5xx)
   │       └─→ Mostrar mensaje de error
   │           └─→ Opción: Exportar JSON local
   │
FIN
```

---

## 7. Componentes de UI

### 7.1. Paleta de Componentes

#### Input de Texto
```
┌────────────────────────────────┐
│ Placeholder text              │
└────────────────────────────────┘

Hover:
┌────────────────────────────────┐
│ Placeholder text              │ ← borde azul
└────────────────────────────────┘

Focus:
┌────────────────────────────────┐
│ User input █                  │ ← sombra azul
└────────────────────────────────┘

Error:
┌────────────────────────────────┐
│ Invalid input                 │ ← borde rojo
└────────────────────────────────┘
⚠️ Este campo es requerido
```

#### Botón Primario
```
Normal:     [   Guardar   ]  (azul)
Hover:      [   Guardar   ]  (azul oscuro + sombra)
Disabled:   [   Guardar   ]  (gris + opacidad 60%)
Loading:    [  ⌛ Guardando... ]
```

#### Radio Buttons
```
⚫ Opción seleccionada
⚪ Opción no seleccionada
```

#### Checkbox
```
☑️ Opción marcada
☐ Opción sin marcar
```

#### Alert Box
```
╭─────────────────────────────────────────╮
│ ✅ Éxito: Operación completada          │
╰─────────────────────────────────────────╯

╭─────────────────────────────────────────╮
│ ⚠️  Advertencia: Revisar campos          │
╰─────────────────────────────────────────╯

╭─────────────────────────────────────────╮
│ ❌ Error: No se pudo conectar al servidor│
╰─────────────────────────────────────────╯

╭─────────────────────────────────────────╮
│ ℹ️  Info: Campo calculado automáticamente│
╰─────────────────────────────────────────╯
```

---

### 7.2. Tarjetas de Riesgo

#### Riesgo Bajo (Verde)
```
╭──────────────────────────────────────╮
│ ✅ RIESGO BAJO                       │
│                                      │
│ [████████░░░░░░░░░░░░░░░░░░░] 8%   │
│                                      │
│ • Mantener estilos de vida saludables│
│ • Control cada 2-5 años             │
╰──────────────────────────────────────╯
```

#### Riesgo Moderado (Naranja)
```
╭──────────────────────────────────────╮
│ ⚠️  RIESGO MODERADO                  │
│                                      │
│ [████████████████░░░░░░░░░░] 16%    │
│                                      │
│ • Intervención en estilo de vida    │
│ • Considerar tamizaje               │
│ • Control cada 6-12 meses           │
╰──────────────────────────────────────╯
```

#### Riesgo Alto (Rojo)
```
╭──────────────────────────────────────╮
│ ❗ RIESGO ALTO                       │
│                                      │
│ [████████████████████████] 35%      │
│                                      │
│ ⚠️  ACCIÓN REQUERIDA:                │
│ • Derivación prioritaria            │
│ • Iniciar tratamiento               │
│ • Control mensual                   │
╰──────────────────────────────────────╯
```

---

## 8. Responsive Design

### 8.1. Breakpoints

```
Mobile:     320px - 767px
Tablet:     768px - 1023px
Desktop:    1024px - 1439px
Wide:       1440px+
```

### 8.2. Vista Mobile (320px - 767px)

```
╔═════════════════════════════╗
║ ≡ MetaCardio           [☰] ║
╠═════════════════════════════╣
║                             ║
║ ┌─────────────────────────┐ ║
║ │ 🔍 BÚSQUEDA             │ ║
║ │                         │ ║
║ │ ID: [__________]        │ ║
║ │     [Buscar]            │ ║
║ └─────────────────────────┘ ║
║                             ║
║ ┌─────────────────────────┐ ║
║ │ 👤 PACIENTE             │ ║
║ │                         │ ║
║ │ Nombre:                 │ ║
║ │ [_________________]     │ ║
║ │                         │ ║
║ │ Apellido:               │ ║
║ │ [_________________]     │ ║
║ │                         │ ║
║ │ Edad: [__] Género: [▾]  │ ║
║ └─────────────────────────┘ ║
║                             ║
║ ┌─────────────────────────┐ ║
║ │ 📏 ANTROPOMETRÍA        │ ║
║ │                         │ ║
║ │ Peso:  [___] kg         │ ║
║ │ Talla: [___] cm         │ ║
║ │                         │ ║
║ │ IMC: 27.7 kg/m²         │ ║
║ │ ⚠️ Sobrepeso             │ ║
║ └─────────────────────────┘ ║
║                             ║
║ [Ver FINDRISC ▾]            ║
║ [Ver Framingham ▾]          ║
║                             ║
║ [💾 Guardar]  [📥 Exportar] ║
║                             ║
╚═════════════════════════════╝
```

### 8.3. Vista Tablet (768px - 1023px)

```
╔════════════════════════════════════════════════╗
║  [💙] MetaCardio                     [FHIR R4] ║
╠════════════════════════════════════════════════╣
║                                                ║
║  ┌──────────────────┐  ┌───────────────────┐  ║
║  │ 🔍 BÚSQUEDA      │  │ 👤 PACIENTE       │  ║
║  │                  │  │                   │  ║
║  │ ID: [________]   │  │ Nombre: [_______] │  ║
║  │     [Buscar]     │  │ Apellido: [_____] │  ║
║  │                  │  │ Edad: [_] M/F     │  ║
║  └──────────────────┘  └───────────────────┘  ║
║                                                ║
║  ┌──────────────────────────────────────────┐ ║
║  │ 📏 ANTROPOMETRÍA                          │ ║
║  │ Peso: [___]  Talla: [___]  IMC: 27.7    │ ║
║  │ Perímetro: [___] ⚠️ Riesgo aumentado     │ ║
║  └──────────────────────────────────────────┘ ║
║                                                ║
║  ┌──────────────────────────────────────────┐ ║
║  │ 🔍 FINDRISC                              │ ║
║  │ [Expandir/Colapsar]                      │ ║
║  └──────────────────────────────────────────┘ ║
║                                                ║
╚════════════════════════════════════════════════╝
```

---

## 9. Accesibilidad

### 9.1. Cumplimiento WCAG 2.1 Nivel AA

#### Contraste de Color
- Texto normal: Ratio mínimo 4.5:1
- Texto grande: Ratio mínimo 3:1
- Elementos interactivos: Ratio mínimo 3:1

#### Navegación por Teclado
```
Tab:          Navegar entre campos
Shift+Tab:    Navegar atrás
Enter:        Activar botón/enviar
Space:        Seleccionar checkbox/radio
Esc:          Cerrar modal
Arrow keys:   Navegar en select/radio groups
```

#### Lectores de Pantalla
- Todos los inputs con `<label>` asociado
- Imágenes con `alt` descriptivo
- Iconos decorativos con `aria-hidden="true"`
- Alerts con `role="alert"` y `aria-live="polite"`
- Modals con `role="dialog"` y `aria-modal="true"`

#### Estados de Foco Visible
```
Input Focus:    Borde azul + sombra
Button Focus:   Outline azul 2px
Link Focus:     Underline + outline
```

---

## 10. Recursos Adicionales

### Herramientas para Crear Prototipos Interactivos

1. **Figma** (Recomendado)
   - URL: https://www.figma.com
   - Colaborativo, basado en web
   - Templates de Material Design

2. **Adobe XD**
   - URL: https://www.adobe.com/products/xd.html
   - Prototipos interactivos
   - Integraciones con Adobe Suite

3. **Sketch** (Mac only)
   - URL: https://www.sketch.com
   - Plugins para FHIR/Healthcare

4. **Balsamiq** (Wireframes rápidos)
   - URL: https://balsamiq.com
   - Estilo "sketch", ideal para bocetos

---

## Conclusión

Este documento describe la interfaz gráfica de usuario de **MetaCardio**, diseñada para ser:

- ✅ **Intuitiva**: Flujo natural de trabajo clínico
- ✅ **Clara**: Presentación visual de riesgos con código de colores
- ✅ **Eficiente**: Cálculos automáticos, mínima entrada manual
- ✅ **Profesional**: Basada en guías clínicas internacionales
- ✅ **Interoperable**: Integración transparente con FHIR R4
- ✅ **Accesible**: Cumplimiento WCAG 2.1 AA

Para la implementación visual final en HTML/CSS/React, consultar:
- `index.html` - Estructura HTML
- `css/styles.css` - Estilos personalizados
- `html/calculadora.jsx` - Componente React con lógica

---

**Archivo:** WIREFRAMES.md  
**Última actualización:** Febrero 23, 2026  
**Autor:** TIS Health  
**Proyecto:** MetaCardio v1.0.0
