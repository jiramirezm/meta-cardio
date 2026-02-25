# 📦 DEPENDENCIAS DEL PROYECTO - MetaCardio

## ✅ Estado Actual: LISTO PARA USAR

Este proyecto **NO requiere instalación de dependencias** gracias al uso de CDN (Content Delivery Networks).

---

## 🌐 Librerías Cargadas vía CDN

### 1. React 18 (Frontend Framework)
```html
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
```
- **Variable global**: `window.React`, `window.ReactDOM`
- **Versión**: 18.x (Producción)
- **Uso**: Framework principal para la interfaz de usuario

### 2. Babel Standalone (Transpilador JSX)
```html
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
```
- **Función**: Convierte JSX a JavaScript en el navegador
- **Configuración**: Archivos .jsx se cargan con `type="text/babel"`

### 3. Tailwind CSS (Framework CSS)
```html
<script src="https://cdn.tailwindcss.com"></script>
```
- **Versión**: Latest
- **Uso**: Utilidades CSS para diseño responsivo

### 4. Lucide Icons (Biblioteca de Iconos)
```html
<script src="https://unpkg.com/lucide@latest"></script>
```
- **Variable global**: `window.lucide`
- **Uso**: Iconos SVG como `Heart`, `Activity`, `User`, etc.

---

## 📁 Archivos JavaScript Locales

### html/fhirService.js
```javascript
// Expuesto globalmente como:
window.fhirService = new FHIRService();
window.FHIRService = FHIRService; // Constructor
```
- **Función**: Servicio para comunicación con servidor FHIR
- **Métodos**: GET/POST/PUT pacientes, crear Bundles

### html/calculadora.jsx
```javascript
// Componente React principal
function App() { /* ... */ }

// Se renderiza automáticamente:
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```
- **Función**: Interfaz principal de la calculadora
- **Estado**: maneja pacientes, calculadoras FINDRISC/Framingham

---

## 🔌 Cómo Funciona la Arquitectura

```
┌─────────────────────────────────────────┐
│         index.html (Punto de entrada)    │
│  - Carga React, Babel, Tailwind, Lucide │
└──────────────────┬──────────────────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
┌────────▼────────┐  ┌───────▼───────────┐
│ fhirService.js  │  │ calculadora.jsx   │
│  (window.*)     │  │  (JSX → Babel)    │
└────────┬────────┘  └───────┬───────────┘
         │                   │
         └─────────┬─────────┘
                   │
         ┌─────────▼──────────┐
         │   FHIR Server      │
         │ (Opcional - API)   │
         └────────────────────┘
```

---

## 🛠️ Alternativa: Instalación Local (Opcional)

Si prefieres usar Node.js local en lugar de CDNs:

### 1. Instalar Node.js
```powershell
# Descargar desde: https://nodejs.org (LTS)
node --version  # Verificar instalación
```

### 2. Instalar dependencias
```powershell
cd d:\xampp\htdocs\meta-cardio
npm install
```

Esto instalará:
- `http-server` (servidor desarrollo simple)

### 3. Ejecutar servidor
```powershell
npm start     # Inicia http-server en puerto 8080
# O
npm run dev   # Alias alternativo
```

### 4. Configurar Build Process (Avanzado)
Si quieres usar importaciones ES6 reales:

```powershell
# Instalar Vite (bundler moderno)
npm install -D vite @vitejs/plugin-react

# Crear vite.config.js
# Migrar estructura a src/
# Cambiar imports en JSX
```

---

## 📋 Comparación de Enfoques

| Característica | CDN (Actual) | Build Local |
|----------------|--------------|-------------|
| Instalación | ❌ No requiere | ✅ npm install |
| Velocidad inicial | ⚡ Instantáneo | 🐢 ~1-2 min |
| Internet requerido | ✅ Sí (CDN) | ❌ No (local) |
| Módulos ES6 | ❌ No soportado | ✅ Soportado |
| Producción | ⚠️ No optimizado | ✅ Optimizado |
| Ideal para | 🎓 Demo/Academia | 🏢 Producción |

---

## ✅ Verificación de Funcionamiento

### 1. Verificar que React esté cargado:
Abrir consola del navegador (F12):
```javascript
console.log(typeof React);        // "object"
console.log(typeof ReactDOM);     // "object"
console.log(typeof lucide);       // "object"
console.log(typeof fhirService);  // "object"
```

### 2. Errores comunes y soluciones:

#### ❌ "React is not defined"
**Solución**: Verificar que index.html carga los scripts de React ANTES de calculadora.jsx

#### ❌ "fhirService is not defined"  
**Solución**: Verificar que fhirService.js se carga ANTES de calculadora.jsx en index.html

#### ❌ "Unexpected token <"
**Solución**: Archivo JSX debe tener `type="text/babel"` en script tag

---

## 📞 Soporte

Para más información, consultar:
- [README.md](README.md) - Documentación completa
- [INICIO-RAPIDO.md](INICIO-RAPIDO.md) - Guía de inicio
- [DOCUMENTACION-TECNICA.md](DOCUMENTACION-TECNICA.md) - Referencias clínicas

---

**Última actualización**: 2026  
**Versión**: 1.0.0  
**Licencia**: Académico/Educativo
