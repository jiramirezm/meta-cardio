// Acceso a librerías cargadas via CDN
const React = window.React;
const { useState, useEffect, useMemo, useCallback } = React;
const fhirService = window.fhirService;

// === FUNCIONES AUXILIARES (FUERA DEL COMPONENTE) ===

// Recomendaciones FINDRISC
const getFindriscRecommendation = (score) => {
  if (score < 7) return "Mantener estilos de vida saludables. Reevaluar en 5 años.";
  if (score < 12) return "Consejería breve sobre alimentación y ejercicio. Reevaluar en 3 años.";
  if (score < 15) return "Intervención en estilo de vida. Considerar tamizaje de glucemia (Glucosa/HbA1c).";
  if (score < 21) return "Derivación a consulta médica. Realizar PTOG o HbA1c. Iniciar programa intensivo.";
  return "Derivación prioritaria. Alta sospecha de diabetes no diagnosticada. Requiere diagnóstico y manejo.";
};

// Recomendaciones Framingham
const getFraminghamRecommendation = (score) => {
  if (score < 10) return "Felicitar al paciente. Reforzar hábitos. Reevaluar en 2-5 años.";
  if (score < 20) return "Monitoreo frecuente. Considerar estatinas si hay agravantes. Control estricto de PA.";
  return "Equivalente a Riesgo Coronario. Intervención farmacológica (Estatinas, AAS) y metas estrictas (LDL<70-100, PA<130/80).";
};

// Calcular IMC
const calculateBMI = (weight, height) => {
  const heightM = height / 100;
  return weight / (heightM * heightM);
};

// Calcular puntaje FINDRISC
const calculateFindrisc = (patientData, bmi) => {
  let score = 0;
  
  // Edad
  if (patientData.age >= 45 && patientData.age <= 54) score += 2;
  else if (patientData.age >= 55 && patientData.age <= 64) score += 3;
  else if (patientData.age > 64) score += 4;
  
  // IMC
  if (bmi >= 25 && bmi <= 30) score += 1;
  else if (bmi > 30) score += 3;
  
  // Cintura
  if (patientData.gender === 'male') {
    if (patientData.waist >= 94 && patientData.waist <= 102) score += 3;
    else if (patientData.waist > 102) score += 4;
  } else {
    if (patientData.waist >= 80 && patientData.waist <= 88) score += 3;
    else if (patientData.waist > 88) score += 4;
  }
  
  // Factores de riesgo
  if (!patientData.physicalActivity) score += 2;
  if (!patientData.veggies) score += 1;
  if (patientData.bpMeds) score += 2;
  if (patientData.glucoseHistory) score += 5;
  
  // Historia familiar
  if (patientData.familyHistory === 'distant') score += 3;
  else if (patientData.familyHistory === 'close') score += 5;
  
  return score;
};

// Calcular riesgo Framingham (simplificado)
const calculateFramingham = (patientData) => {
  let score = 2;
  
  if (patientData.gender === 'male') score += 2;
  if (patientData.age > 50) score += 4;
  if (patientData.smoker) score += 4;
  if (patientData.cholesterol > 240) score += 2;
  if (patientData.hdl < 40) score += 2;
  if (patientData.bpSystolic > 140) score += 3;
  
  return Math.min(score, 30); // Cap a 30%
};

// Colores de riesgo
const getRiskColor = (score, type) => {
  if (type === 'findrisc') {
    if (score < 7) return 'bg-green-100 text-green-800 border-green-200';
    if (score < 15) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  }
  if (type === 'framingham') {
    if (score < 10) return 'bg-green-100 text-green-800 border-green-200';
    if (score < 20) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  }
  return 'bg-slate-100';
};

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}>
    {children}
  </div>
);

// Componente de Alerta Reutilizable
const RecommendationAlert = ({ score, type, text }) => {
  let colorClass = "bg-slate-100 text-slate-800 border-slate-200";
  let icon = <i data-lucide="info" className="h-5 w-5 mr-2"></i>;
  let title = "Pendiente";

  if (type === 'findrisc') {
      if (score < 7) {
          colorClass = "bg-green-50 text-green-800 border-green-200 border-l-4";
          icon = <i data-lucide="check-circle" className="h-5 w-5 mr-2 text-green-600"></i>;
          title = "Riesgo Bajo";
      } else if (score < 15) {
          colorClass = "bg-yellow-50 text-yellow-800 border-yellow-300 border-l-4";
          icon = <i data-lucide="alert-triangle" className="h-5 w-5 mr-2 text-yellow-600"></i>;
          title = "Riesgo Moderado / Ligeramente Elevado";
      } else {
          colorClass = "bg-red-50 text-red-800 border-red-400 border-l-4";
          icon = <i data-lucide="alert-triangle" className="h-5 w-5 mr-2 text-red-600"></i>;
          title = "Riesgo Alto / Muy Alto";
      }
  } else if (type === 'framingham') {
       if (score < 10) {
          colorClass = "bg-green-50 text-green-800 border-green-200 border-l-4";
          icon = <i data-lucide="check-circle" className="h-5 w-5 mr-2 text-green-600"></i>;
          title = "Riesgo Bajo (<10%)";
      } else if (score < 20) {
          colorClass = "bg-yellow-50 text-yellow-800 border-yellow-300 border-l-4";
          icon = <i data-lucide="alert-triangle" className="h-5 w-5 mr-2 text-yellow-600"></i>;
          title = "Riesgo Intermedio (10-20%)";
      } else {
          colorClass = "bg-red-50 text-red-800 border-red-400 border-l-4";
          icon = <i data-lucide="alert-triangle" className="h-5 w-5 mr-2 text-red-600"></i>;
          title = "Riesgo Alto (>20%)";
      }
  }

  return (
    <div className={`mt-4 p-4 rounded-r-lg border border-r border-t border-b ${colorClass} transition-all duration-300 ease-in-out`}>
      <div className="flex items-start">
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide mb-1">{title}</h3>
          <p className="text-sm font-medium leading-relaxed">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('patient');
  
  // Estado para gestión de paciente (CRUD)
  const [patientSearch, setPatientSearch] = useState({
    identifier: '',
    firstName: '',
    lastName: '',
    birthDate: ''
  });
  const [currentPatient, setCurrentPatient] = useState(null);
  const [isNewPatient, setIsNewPatient] = useState(true);
  const [searchStatus, setSearchStatus] = useState({ message: '', type: '' });
  const [saveStatus, setSaveStatus] = useState({ message: '', type: '' });
  
  const [patientData, setPatientData] = useState({
    age: 45,
    gender: 'male',
    height: 175, // cm
    weight: 80, // kg
    waist: 90, // cm
    bpSystolic: 120,
    cholesterol: 180,
    hdl: 50,
    smoker: false,
    physicalActivity: true, // +30 min daily
    veggies: true, // daily consumption
    bpMeds: false,
    glucoseHistory: false,
    familyHistory: 'no' // no, close, distant
  });

  // === CÁLCULOS AUTOMÁTICOS CON USEMEMO (OPTIMIZADO) ===
  const bmi = useMemo(() => {
    return calculateBMI(patientData.weight, patientData.height);
  }, [patientData.weight, patientData.height]);

  const findriscScore = useMemo(() => {
    return calculateFindrisc(patientData, bmi);
  }, [patientData, bmi]);

  const framinghamScore = useMemo(() => {
    return calculateFramingham(patientData);
  }, [patientData]);

  const recommendations = useMemo(() => ({
    findrisc: getFindriscRecommendation(findriscScore),
    framingham: getFraminghamRecommendation(framinghamScore)
  }), [findriscScore, framinghamScore]);

  const scores = useMemo(() => ({
    bmi: bmi.toFixed(1),
    findrisc: findriscScore,
    framingham: framinghamScore
  }), [bmi, findriscScore, framinghamScore]);

  // --- LÓGICA DE CÁLCULO Y RECOMENDACIÓN (SEGÚN DOCUMENTACIÓN) ---
  
  // === FUNCIONES CRUD PARA PACIENTES ===
  
  /**
   * Buscar paciente por identificación (GET) - Optimizado con useCallback
   */
  const handleSearchPatient = useCallback(async () => {
    if (!patientSearch.identifier) {
      setSearchStatus({ message: 'Por favor ingrese un número de identificación', type: 'error' });
      return;
    }

    setSearchStatus({ message: 'Buscando paciente...', type: 'info' });
    
    try {
      const patient = await fhirService.getPatient(patientSearch.identifier);
      
      if (patient) {
        // Paciente encontrado - cargar datos
        setCurrentPatient(patient);
        setIsNewPatient(false);
        
        // Mapear datos FHIR a formulario
        const birthYear = patient.birthDate ? new Date(patient.birthDate).getFullYear() : new Date().getFullYear();
        const age = new Date().getFullYear() - birthYear;
        
        setPatientData(prev => ({
          ...prev,
          age: age,
          gender: patient.gender || 'male'
        }));
        
        setPatientSearch(prev => ({
          ...prev,
          firstName: patient.name?.[0]?.given?.[0] || '',
          lastName: patient.name?.[0]?.family || '',
          birthDate: patient.birthDate || ''
        }));
        
        setSearchStatus({ 
          message: `Paciente encontrado: ${patient.name?.[0]?.given?.[0]} ${patient.name?.[0]?.family}`, 
          type: 'success' 
        });
      } else {
        // Paciente no encontrado - preparar para crear nuevo
        setCurrentPatient(null);
        setIsNewPatient(true);
        setSearchStatus({ 
          message: 'Paciente no encontrado. Complete los datos para crear un nuevo registro.', 
          type: 'warning' 
        });
      }
    } catch (error) {
      console.error('Error al buscar paciente:', error);
      setSearchStatus({ 
        message: 'Error al conectar con servidor FHIR. Modo offline activado.', 
        type: 'error' 
      });
      setIsNewPatient(true);
    }
  }, [patientSearch.identifier]);

  /**
   * Guardar/Actualizar paciente y enviar bundle completo (POST/PUT) - Optimizado
   */
  const handleSaveToFHIR = useCallback(async () => {
    setSaveStatus({ message: 'Guardando en servidor FHIR...', type: 'info' });
    
    try {
      // Preparar datos completos para bundle
      const completeData = {
        patientId: currentPatient?.id || null,
        isNewPatient: isNewPatient,
        patientData: {
          identifier: patientSearch.identifier,
          firstName: patientSearch.firstName,
          lastName: patientSearch.lastName,
          birthDate: patientSearch.birthDate,
          gender: patientData.gender,
          age: patientData.age
        },
        scores: scores,
        recommendations: recommendations
      };

      // Enviar bundle de transacción
      const response = await fhirService.submitBundle(completeData);
      
      setSaveStatus({ 
        message: '✓ Datos guardados exitosamente en historia clínica FHIR', 
        type: 'success' 
      });
      
      // Si era nuevo paciente, actualizar estado
      if (isNewPatient && response.entry) {
        const patientEntry = response.entry.find(e => e.resource?.resourceType === 'Patient');
        if (patientEntry) {
          setCurrentPatient(patientEntry.resource);
          setIsNewPatient(false);
        }
      }
      
      // Auto-ocultar mensaje después de 5 segundos
      setTimeout(() => setSaveStatus({ message: '', type: '' }), 5000);
      
    } catch (error) {
      console.error('Error al guardar:', error);
      setSaveStatus({ 
        message: 'Error al guardar. Verifique conexión con servidor FHIR o use modo offline.', 
        type: 'error' 
      });
    }
  }, [currentPatient, isNewPatient, patientSearch, patientData, scores, recommendations]);

  /**
   * Exportar Bundle JSON para descarga local - Optimizado
   */
  const handleExportJSON = useCallback(() => {
    const completeData = {
      patientId: currentPatient?.id || `temp-${Date.now()}`,
      isNewPatient: isNewPatient,
      patientData: {
        identifier: patientSearch.identifier,
        firstName: patientSearch.firstName,
        lastName: patientSearch.lastName,
        birthDate: patientSearch.birthDate,
        gender: patientData.gender,
        age: patientData.age,
        height: patientData.height,
        weight: patientData.weight,
        waist: patientData.waist
      },
      scores: scores,
      recommendations: recommendations
    };

    const bundle = fhirService.buildTransactionBundle(completeData);
    
    // Crear archivo para descarga
    const dataStr = JSON.stringify(bundle, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `metacardio-bundle-${patientSearch.identifier || Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    setSaveStatus({ message: '✓ Bundle JSON descargado', type: 'success' });
    setTimeout(() => setSaveStatus({ message: '', type: '' }), 3000);
  }, [currentPatient, isNewPatient, patientSearch, patientData, scores, recommendations]);
  
  // --- MANEJO DE CAMBIOS EN INPUTS ---
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPatientData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Componente para mostrar puntos ganados (Feedback visual)
  const PointBadge = ({ points }) => (
    <span className={`ml-2 text-xs font-bold px-2 py-0.5 rounded-full ${points > 0 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-400'}`}>
      +{points} pts
    </span>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-10">
      
      {/* Header Corporativo */}
      <header className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-10 border-b-4 border-green-500">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-auto flex items-center justify-center bg-white rounded p-1">
                 <img 
                    src="../css/logo.jpeg" 
                    alt="MetaCardio Logo" 
                    className="h-full w-auto object-contain"
                    onError={(e) => {e.target.style.display='none'; e.target.nextSibling.style.display='block'}}
                 />
                 <i data-lucide="heart" className="h-8 w-8 text-blue-900 hidden"></i>
            </div>
            <div>
                <h1 className="text-2xl font-bold tracking-tight">MetaCardio</h1>
                <p className="text-xs text-green-400 font-medium tracking-wide uppercase">Desarrollado por TIS Health</p>
            </div>
          </div>
          <div className="text-xs bg-slate-800 border border-slate-700 px-3 py-1 rounded text-slate-300 hidden sm:block">
            Dr. Demo User | Licencia Pro
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        
        {/* Navegación Principal */}
        <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'patient', label: 'Datos Paciente', icon: 'user' },
              { id: 'findrisc', label: 'Escala FINDRISC', icon: 'activity' },
              { id: 'framingham', label: 'Escala Framingham', icon: 'heart' },
              { id: 'report', label: 'Reporte Clínico', icon: 'file-text' },
              { id: 'protocols', label: 'Protocolos y Evidencia', icon: 'book-open' },
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        activeTab === tab.id 
                        ? 'bg-blue-900 text-white shadow-md' 
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                >
                    <i data-lucide={tab.icon} className="h-4 w-4"></i>
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>

        {/* --- CONTENIDO --- */}
        <div className="transition-all duration-300">
            
            {/* 1. DATOS PACIENTE */}
            {activeTab === 'patient' && (
                <div className="space-y-4">
                    {/* SECCIÓN BÚSQUEDA/CRUD */}
                    <Card className="p-6 border-t-4 border-green-500">
                        <h2 className="text-lg font-semibold flex items-center mb-4 text-blue-900">
                            <i data-lucide="search" className="mr-2 h-5 w-5"></i> Búsqueda y Gestión de Paciente
                        </h2>
                        
                        <div className="space-y-4">
                            {/* Búsqueda por identificación */}
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Número de Identificación *
                                    </label>
                                    <input 
                                        type="text" 
                                        value={patientSearch.identifier}
                                        onChange={(e) => setPatientSearch(prev => ({...prev, identifier: e.target.value}))}
                                        placeholder="Ej: 1234567890"
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                                    />
                                </div>
                                <div className="flex items-end">
                                    <button 
                                        onClick={handleSearchPatient}
                                        className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800 transition flex items-center space-x-2"
                                    >
                                        <i data-lucide="search" className="h-4 w-4"></i>
                                        <span>Buscar</span>
                                    </button>
                                </div>
                            </div>

                            {/* Mensaje de estado búsqueda */}
                            {searchStatus.message && (
                                <div className={`p-3 rounded text-sm flex items-center ${
                                    searchStatus.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' :
                                    searchStatus.type === 'warning' ? 'bg-yellow-50 text-yellow-800 border border-yellow-200' :
                                    searchStatus.type === 'error' ? 'bg-red-50 text-red-800 border border-red-200' :
                                    'bg-blue-50 text-blue-800 border border-blue-200'
                                }`}>
                                    {searchStatus.type === 'success' && <i data-lucide="check-circle" className="h-4 w-4 mr-2 flex-shrink-0"></i>}
                                    {searchStatus.type === 'warning' && <i data-lucide="alert-triangle" className="h-4 w-4 mr-2 flex-shrink-0"></i>}
                                    {searchStatus.type === 'error' && <i data-lucide="alert-triangle" className="h-4 w-4 mr-2 flex-shrink-0"></i>}
                                    {searchStatus.type === 'info' && <i data-lucide="info" className="h-4 w-4 mr-2 flex-shrink-0"></i>}
                                    <span>{searchStatus.message}</span>
                                </div>
                            )}

                            {/* Datos adicionales del paciente */}
                            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Nombres</label>
                                    <input 
                                        type="text" 
                                        value={patientSearch.firstName}
                                        onChange={(e) => setPatientSearch(prev => ({...prev, firstName: e.target.value}))}
                                        placeholder="Nombres del paciente"
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Apellidos</label>
                                    <input 
                                        type="text" 
                                        value={patientSearch.lastName}
                                        onChange={(e) => setPatientSearch(prev => ({...prev, lastName: e.target.value}))}
                                        placeholder="Apellidos del paciente"
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Fecha de Nacimiento</label>
                                    <input 
                                        type="date" 
                                        value={patientSearch.birthDate}
                                        onChange={(e) => {
                                            setPatientSearch(prev => ({...prev, birthDate: e.target.value}));
                                            // Calcular edad automáticamente
                                            if (e.target.value) {
                                                const birthYear = new Date(e.target.value).getFullYear();
                                                const age = new Date().getFullYear() - birthYear;
                                                setPatientData(prev => ({...prev, age: age}));
                                            }
                                        }}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                                    />
                                </div>
                                <div className="flex items-end">
                                    <div className={`px-4 py-2 rounded text-sm font-medium w-full text-center ${
                                        isNewPatient ? 'bg-green-50 text-green-700 border border-green-200' : 
                                        'bg-blue-50 text-blue-700 border border-blue-200'
                                    }`}>
                                        {isNewPatient ? (
                                            <span className="flex items-center justify-center">
                                                <i data-lucide="user-plus" className="h-4 w-4 mr-1"></i> Nuevo Paciente
                                            </span>
                                        ) : (
                                            <span className="flex items-center justify-center">
                                                <i data-lucide="user" className="h-4 w-4 mr-1"></i> Paciente Existente
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* DATOS DEMOGRÁFICOS Y ANTROPOMETRÍA */}
                    <div className="grid md:grid-cols-2 gap-4">
                    <Card className="p-6 border-l-4 border-blue-900">
                        <h2 className="text-lg font-semibold flex items-center mb-4 text-blue-900">
                            <i data-lucide="user" className="mr-2 h-5 w-5"></i> Datos Demográficos
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Edad (años)</label>
                                <div className="flex items-center">
                                  <input type="number" name="age" value={patientData.age} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                                  {/* Indicador de puntos dinámico */}
                                  <PointBadge points={
                                    patientData.age > 64 ? 4 : patientData.age >= 55 ? 3 : patientData.age >= 45 ? 2 : 0
                                  } />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Sexo Biológico</label>
                                <select name="gender" value={patientData.gender} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option value="male">Masculino</option>
                                    <option value="female">Femenino</option>
                                </select>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 border-l-4 border-blue-900">
                        <h2 className="text-lg font-semibold flex items-center mb-4 text-blue-900">
                            <i data-lucide="scale" className="mr-2 h-5 w-5"></i> Antropometría
                        </h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Peso (kg)</label>
                                    <input type="number" name="weight" value={patientData.weight} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Altura (cm)</label>
                                    <input type="number" name="height" value={patientData.height} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                            </div>
                            
                            {/* Calculadora IMC visual */}
                            <div className="flex justify-between items-center bg-slate-50 p-2 rounded border">
                                <span className="text-sm font-medium text-slate-600">IMC Calculado:</span>
                                <div className="flex items-center">
                                  <span className="text-lg font-bold text-blue-900 mr-2">{scores.bmi}</span>
                                  <PointBadge points={scores.bmi > 30 ? 3 : scores.bmi >= 25 ? 1 : 0} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Perímetro Abdominal (cm)</label>
                                <div className="flex items-center">
                                  <input type="number" name="waist" value={patientData.waist} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                                  <div className="ml-2">
                                    {/* Lógica de puntos cintura para mostrar badge */}
                                    {(patientData.gender === 'male' && patientData.waist > 102) || (patientData.gender === 'female' && patientData.waist > 88) ? <PointBadge points={4} /> :
                                     (patientData.gender === 'male' && patientData.waist >= 94) || (patientData.gender === 'female' && patientData.waist >= 80) ? <PointBadge points={3} /> : 
                                     <PointBadge points={0} />}
                                  </div>
                                </div>
                                <p className="text-xs text-slate-500 mt-1">Corte riesgo: H &gt; 94cm | M &gt; 80cm</p>
                            </div>
                        </div>
                    </Card>
                    </div>
                </div>
            )}
            {/* 2. FINDRISC */}
            {activeTab === 'findrisc' && (
                <Card className="p-6 border-t-4 border-green-500">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-lg font-semibold flex items-center text-blue-900">
                                <i data-lucide="activity" className="mr-2 h-5 w-5"></i> Cuestionario FINDRISC
                            </h2>
                            <p className="text-sm text-slate-500">Evaluación de riesgo Diabetes Tipo 2 (10 años)</p>
                        </div>
                        <div className={`px-4 py-2 rounded-lg border text-center ${getRiskColor(scores.findrisc, 'findrisc')}`}>
                            <div className="text-xs font-bold uppercase tracking-wider opacity-80">Puntaje Total</div>
                            <div className="text-3xl font-bold">{scores.findrisc}</div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className={`p-3 rounded-lg border flex justify-between items-center ${!patientData.physicalActivity ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
                            <label className="flex items-center space-x-3 cursor-pointer flex-1">
                                <input type="checkbox" name="physicalActivity" checked={!patientData.physicalActivity} onChange={() => setPatientData(p => ({...p, physicalActivity: !p.physicalActivity}))} className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
                                <span className="text-slate-700">Realiza MENOS de 30 min de actividad física diaria</span>
                            </label>
                            <PointBadge points={!patientData.physicalActivity ? 2 : 0} />
                        </div>

                        <div className={`p-3 rounded-lg border flex justify-between items-center ${!patientData.veggies ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
                            <label className="flex items-center space-x-3 cursor-pointer flex-1">
                                <input type="checkbox" name="veggies" checked={!patientData.veggies} onChange={() => setPatientData(p => ({...p, veggies: !p.veggies}))} className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
                                <span className="text-slate-700">Come verduras o frutas MENOS de todos los días</span>
                            </label>
                            <PointBadge points={!patientData.veggies ? 1 : 0} />
                        </div>

                        <div className={`p-3 rounded-lg border flex justify-between items-center ${patientData.bpMeds ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
                            <label className="flex items-center space-x-3 cursor-pointer flex-1">
                                <input type="checkbox" name="bpMeds" checked={patientData.bpMeds} onChange={handleInputChange} className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
                                <span className="text-slate-700">Toma medicación para hipertensión regularmente</span>
                            </label>
                            <PointBadge points={patientData.bpMeds ? 2 : 0} />
                        </div>

                        <div className={`p-3 rounded-lg border flex justify-between items-center ${patientData.glucoseHistory ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
                            <label className="flex items-center space-x-3 cursor-pointer flex-1">
                                <input type="checkbox" name="glucoseHistory" checked={patientData.glucoseHistory} onChange={handleInputChange} className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
                                <span className="text-slate-700">Le han encontrado glucosa alta alguna vez</span>
                            </label>
                            <PointBadge points={patientData.glucoseHistory ? 5 : 0} />
                        </div>

                        <div className="pt-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Historial familiar de Diabetes</label>
                            <div className="space-y-2">
                                {['no', 'distant', 'close'].map(opt => (
                                    <label key={opt} className={`flex items-center justify-between p-3 rounded border cursor-pointer ${patientData.familyHistory === opt ? 'bg-blue-50 border-blue-300 ring-1 ring-blue-300' : 'hover:bg-slate-50'}`}>
                                        <div className="flex items-center space-x-3">
                                            <input 
                                                type="radio" 
                                                name="familyHistory" 
                                                value={opt} 
                                                checked={patientData.familyHistory === opt} 
                                                onChange={handleInputChange} 
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500" 
                                            />
                                            <span className="text-sm text-slate-700">
                                                {opt === 'no' && 'No'}
                                                {opt === 'distant' && 'Sí: Abuelos, tíos o primos (2do grado)'}
                                                {opt === 'close' && 'Sí: Padres, hermanos o hijos (1er grado)'}
                                            </span>
                                        </div>
                                        <PointBadge points={opt === 'close' ? 5 : opt === 'distant' ? 3 : 0} />
                                    </label>
                                ))}
                            </div>
                        </div>
                        
                        {/* ALERTA EN TIEMPO REAL - SECCIÓN FINDRISC */}
                        <RecommendationAlert 
                            score={scores.findrisc} 
                            type="findrisc" 
                            text={recommendations.findrisc} 
                        />
                    </div>
                </Card>
            )}

            {/* 3. FRAMINGHAM */}
            {activeTab === 'framingham' && (
                <Card className="p-6 border-t-4 border-red-500">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-lg font-semibold flex items-center text-blue-900">
                                <i data-lucide="heart" className="mr-2 h-5 w-5"></i> Riesgo Cardiovascular (Framingham)
                            </h2>
                            <p className="text-sm text-slate-500">Estimación de riesgo evento CV a 10 años</p>
                        </div>
                        <div className={`px-4 py-2 rounded-lg border text-center ${getRiskColor(scores.framingham, 'framingham')}`}>
                            <div className="text-xs font-bold uppercase tracking-wider opacity-80">Probabilidad</div>
                            <div className="text-3xl font-bold">{scores.framingham}%</div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Presión Sistólica (mmHg)</label>
                            <input type="number" name="bpSystolic" value={patientData.bpSystolic} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Colesterol Total (mg/dL)</label>
                            <input type="number" name="cholesterol" value={patientData.cholesterol} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Colesterol HDL (mg/dL)</label>
                            <input type="number" name="hdl" value={patientData.hdl} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div className="flex items-center pt-6">
                            <label className="flex items-center space-x-3 cursor-pointer bg-slate-100 p-3 rounded w-full hover:bg-slate-200 transition">
                                <input type="checkbox" name="smoker" checked={patientData.smoker} onChange={handleInputChange} className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
                                <span className="text-slate-700 font-medium">¿Fumador actual?</span>
                            </label>
                        </div>
                    </div>

                    {/* ALERTA EN TIEMPO REAL - SECCIÓN FRAMINGHAM */}
                    <RecommendationAlert 
                            score={scores.framingham} 
                            type="framingham" 
                            text={recommendations.framingham} 
                    />
                </Card>
            )}

            {/* 4. REPORTE */}
            {activeTab === 'report' && (
                <div className="space-y-4">
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                        <div className="flex">
                            <i data-lucide="info" className="h-5 w-5 text-yellow-600 mr-3 flex-shrink-0"></i>
                            <div>
                                <p className="text-sm text-yellow-800 font-medium">Vista Previa de Documento Clínico (Composition)</p>
                                <p className="text-xs text-yellow-700">Incluye lógica CDSS basada en guías clínicas internacionales.</p>
                            </div>
                        </div>
                    </div>

                    <Card className="p-8 print:shadow-none">
                        <div className="border-b pb-4 mb-4 flex justify-between items-end">
                            <div className="flex items-center space-x-4">
                                <div className="h-10 w-10">
                                    <img 
                                        src="../css/logo.jpeg" 
                                        alt="Logo" 
                                        className="h-full w-full object-contain"
                                        onError={(e) => {e.target.style.display='none'}}
                                    />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-slate-800">Informe MetaCardio</h1>
                                    <p className="text-slate-500 text-sm">Powered by TIS Health | Modelo Integral de Atención</p>
                                </div>
                            </div>
                            <div className="text-right text-xs text-slate-400">
                                Fecha: {new Date().toLocaleDateString()}
                            </div>
                        </div>

                        {/* RESULTADOS RESUMIDOS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            {/* Card Resumen FINDRISC */}
                            <div className={`p-4 rounded-lg border ${getRiskColor(scores.findrisc, 'findrisc')}`}>
                                <h3 className="text-xs font-bold uppercase opacity-70 mb-1 flex items-center">
                                    <i data-lucide="activity" className="h-3 w-3 mr-1"></i> Riesgo Diabetes T2 (Findrisc)
                                </h3>
                                <div className="text-2xl font-bold">{scores.findrisc} puntos</div>
                                {/* Usamos el nuevo componente de alerta aquí también para consistencia */}
                                <RecommendationAlert 
                                    score={scores.findrisc} 
                                    type="findrisc" 
                                    text={recommendations.findrisc} 
                                />
                            </div>

                            {/* Card Resumen Framingham */}
                            <div className={`p-4 rounded-lg border ${getRiskColor(scores.framingham, 'framingham')}`}>
                                <h3 className="text-xs font-bold uppercase opacity-70 mb-1 flex items-center">
                                    <i data-lucide="heart" className="h-3 w-3 mr-1"></i> Riesgo CV (Framingham)
                                </h3>
                                <div className="text-2xl font-bold">{scores.framingham}%</div>
                                {/* Usamos el nuevo componente de alerta aquí también para consistencia */}
                                <RecommendationAlert 
                                    score={scores.framingham} 
                                    type="framingham" 
                                    text={recommendations.framingham} 
                                />
                            </div>
                        </div>

                        {/* FHIR Code Snippet */}
                        <div className="mt-8">
                            <h3 className="text-sm font-bold text-slate-700 mb-2 flex items-center">
                                <i data-lucide="file-text" className="h-4 w-4 mr-1"></i> FHIR Resource Preview (JSON)
                            </h3>
                            <div className="bg-slate-900 text-slate-300 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                                <pre>{`{
  "resourceType": "Composition",
  "status": "final",
  "title": "Informe de Riesgo MetaCardio",
  "author": [{"display": "TIS Health System"}],
  "section": [
    {
      "title": "Cálculo Riesgo Diabetes T2",
      "code": { "coding": [{"system": "http://loinc.org", "code": "80562-2"}] },
      "entry": [{
         "reference": "Observation/findrisc-score", 
         "value": ${scores.findrisc},
         "interpretation": "${recommendations.findrisc.split('.')[0]}"
      }]
    },
    {
      "title": "Cálculo Riesgo Cardiovascular",
      "code": { "coding": [{"system": "http://loinc.org", "code": "80945-9"}] },
      "entry": [{
         "reference": "Observation/framingham-score", 
         "value": "${scores.framingham}%",
         "interpretation": "${recommendations.framingham.split('.')[0]}"
      }]
    }
  ]
}`}</pre>
                            </div>
                        </div>
                    </Card>

                    {/* Mensaje de estado guardado */}
                    {saveStatus.message && (
                        <div className={`p-4 rounded-lg text-sm flex items-center ${
                            saveStatus.type === 'success' ? 'bg-green-50 text-green-800 border-2 border-green-200' :
                            saveStatus.type === 'error' ? 'bg-red-50 text-red-800 border-2 border-red-200' :
                            'bg-blue-50 text-blue-800 border-2 border-blue-200'
                        }`}>
                            {saveStatus.type === 'success' && <i data-lucide="check-circle" className="h-5 w-5 mr-2 flex-shrink-0"></i>}
                            {saveStatus.type === 'error' && <i data-lucide="alert-triangle" className="h-5 w-5 mr-2 flex-shrink-0"></i>}
                            {saveStatus.type === 'info' && <i data-lucide="info" className="h-5 w-5 mr-2 flex-shrink-0"></i>}
                            <span className="font-medium">{saveStatus.message}</span>
                        </div>
                    )}

                    <div className="flex justify-center gap-4 mt-6 flex-wrap">
                        <button 
                            onClick={handleSaveToFHIR}
                            className="flex items-center space-x-2 bg-blue-900 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-800 transition"
                        >
                            <i data-lucide="save" className="h-5 w-5"></i>
                            <span>Guardar en Historia Clínica (FHIR Server)</span>
                        </button>
                        
                        <button 
                            onClick={handleExportJSON}
                            className="flex items-center space-x-2 bg-slate-700 text-white px-6 py-3 rounded-full shadow-lg hover:bg-slate-600 transition"
                        >
                            <i data-lucide="file-text" className="h-5 w-5"></i>
                            <span>Descargar Bundle JSON</span>
                        </button>
                    </div>
                </div>
            )}

            {/* 5. PROTOCOLOS (NUEVA PESTAÑA) */}
            {activeTab === 'protocols' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
                            <i data-lucide="book-open" className="h-6 w-6 mr-2"></i> Protocolos y Referencias
                        </h2>
                        
                        <div className="space-y-8">
                            {/* TABLA FINDRISC */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">1. Escala FINDRISC (Diabetes T2)</h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border border-slate-200">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="p-2 border text-left">Puntuación</th>
                                                <th className="p-2 border text-left">Riesgo (10 años)</th>
                                                <th className="p-2 border text-left">Recomendación Clínica</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b"><td className="p-2 font-mono">&lt; 7</td><td className="p-2">1% (Bajo)</td><td className="p-2">Mantener estilos de vida saludables.</td></tr>
                                            <tr className="border-b"><td className="p-2 font-mono">7 - 11</td><td className="p-2">4% (Ligero)</td><td className="p-2">Consejería breve. Reevaluar en 3 años.</td></tr>
                                            <tr className="border-b"><td className="p-2 font-mono">12 - 14</td><td className="p-2">17% (Moderado)</td><td className="p-2">Intervención estilo de vida. Tamizaje glucemia.</td></tr>
                                            <tr className="border-b"><td className="p-2 font-mono">15 - 20</td><td className="p-2">33% (Alto)</td><td className="p-2 font-bold text-red-600">Derivación médica. PTOG o HbA1c.</td></tr>
                                            <tr className="border-b bg-red-50"><td className="p-2 font-mono">&gt; 20</td><td className="p-2">50% (Muy Alto)</td><td className="p-2 font-bold text-red-800">Derivación prioritaria. Sospecha DM2.</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            {/* TABLA FRAMINGHAM */}
                            <section>
                                <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">2. Riesgo Framingham (Cardiovascular)</h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border border-slate-200">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="p-2 border text-left">Riesgo</th>
                                                <th className="p-2 border text-left">Categoría</th>
                                                <th className="p-2 border text-left">Recomendación (ATP III)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b"><td className="p-2 font-mono">&lt; 10%</td><td className="p-2">Bajo</td><td className="p-2">Reforzar hábitos. Reevaluar 2-5 años.</td></tr>
                                            <tr className="border-b"><td className="p-2 font-mono">10% - 20%</td><td className="p-2">Intermedio</td><td className="p-2">Monitoreo frecuente. Considerar estatinas.</td></tr>
                                            <tr className="border-b bg-red-50"><td className="p-2 font-mono">&gt; 20%</td><td className="p-2">Alto</td><td className="p-2 font-bold text-red-800">Intervención farmacológica estricta.</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            {/* REFERENCIAS */}
                            <section className="bg-slate-50 p-4 rounded text-xs text-slate-600">
                                <h4 className="font-bold mb-2 uppercase">Bibliografía (Sustento Científico)</h4>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Lindström, J., & Tuomilehto, J. (2003). The diabetes risk score... <i>Diabetes Care</i>.</li>
                                    <li>D'Agostino, R. B., et al. (2008). General cardiovascular risk profile... <i>Circulation</i>.</li>
                                    <li>MinSalud Colombia (2016). Vía Clínica para DM2.</li>
                                    <li>NCEP ATP III (2001). JAMA.</li>
                                </ul>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
// Renderizar la aplicaci�n en el DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
