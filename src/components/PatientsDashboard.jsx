import React, { useState, useMemo, useEffect } from 'react';
import { useRegistroPacientes } from '../hooks/useRegistroPacientes';
import RegistroMetricsDashboard from './RegistroMetricsDashboard';
import EditRegistroModal from './EditRegistroModal';
import { 
  Users, 
  Search, 
  MapPin, 
  FileText, 
  Loader2, 
  MessageSquare,
  TrendingUp,
  Globe,
  BarChart3,
  Edit,
  Trash2,
  User
} from 'lucide-react';

const PatientsDashboard = ({ onNavigateToConversation }) => {
  const { registros, loading: loadingRegistros, error, updateRegistro, deleteRegistro } = useRegistroPacientes();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPais, setFilterPais] = useState('');
  const [filterTest, setFilterTest] = useState('');
  const [filterClientId, setFilterClientId] = useState('');
  const [showMetrics, setShowMetrics] = useState(true);
  const [editingRegistro, setEditingRegistro] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const loading = loadingRegistros;

  // Usar siempre los datos de la tabla registro
  const datos = registros || [];

  // Debug: Log para verificar datos
  useEffect(() => {
    console.log('PatientsDashboard - Registros:', registros?.length || 0, registros);
    console.log('PatientsDashboard - Loading:', loadingRegistros);
    console.log('PatientsDashboard - Error:', error);
    console.log('PatientsDashboard - Datos:', datos?.length || 0);
  }, [registros, loadingRegistros, error, datos]);

  // Obtener valores únicos para los filtros
  const paisesUnicos = useMemo(() => {
    const paises = datos
      .map(p => p.pais || p.country || p.país)
      .filter(Boolean);
    return [...new Set(paises)].sort();
  }, [datos]);

  const testsUnicos = useMemo(() => {
    const tests = datos
      .map(p => p.test || p.tipo_test || p.tipoTest)
      .filter(Boolean);
    return [...new Set(tests)].sort();
  }, [datos]);

  // Clientes únicos para el filtro (desde la relación clients en cada registro)
  const clientesUnicos = useMemo(() => {
    const seen = new Set();
    const list = [];
    datos.forEach(p => {
      const id = p.client_id;
      if (!id || seen.has(id)) return;
      seen.add(id);
      const label = p.clients?.full_name || p.clients?.organization_name || id;
      list.push({ id, label });
    });
    return list.sort((a, b) => (a.label || '').localeCompare(b.label || ''));
  }, [datos]);

  // Filtrar datos
  const datosFiltrados = useMemo(() => {
    if (!datos || datos.length === 0) {
      return [];
    }
    
    return datos.filter(p => {
      if (!p) return false;
      
      const nombre = (p.paciente || p.nombre || p.name || p.full_name || '').toLowerCase();
      const pais = (p.pais || p.country || p.país || '').toLowerCase();
      const test = (p.test || p.tipo_test || p.tipoTest || '').toLowerCase();

      const matchNombre = !searchTerm || nombre.includes(searchTerm.toLowerCase());
      const matchPais = !filterPais || pais === filterPais.toLowerCase();
      const matchTest = !filterTest || test === filterTest.toLowerCase();
      const matchClient = !filterClientId || p.client_id === filterClientId;

      return matchNombre && matchPais && matchTest && matchClient;
    });
  }, [datos, searchTerm, filterPais, filterTest, filterClientId]);

  // Formatear fecha
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  // Manejar edición
  const handleEdit = (registro) => {
    setEditingRegistro(registro);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (id, updates) => {
    await updateRegistro(id, updates);
    setIsEditModalOpen(false);
    setEditingRegistro(null);
  };

  // Manejar eliminación
  const handleDelete = async (id, paciente) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar el registro de "${paciente || 'este paciente'}"?`)) {
      try {
        await deleteRegistro(id);
      } catch (err) {
        alert('Error al eliminar el registro: ' + err.message);
      }
    }
  };


  if (loading) {
    return (
      <div className="h-full flex items-center justify-center" style={{ backgroundColor: '#0b141a' }}>
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-green-400 animate-spin mx-auto mb-2" />
          <p className="text-xs text-gray-400">Cargando registros...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center" style={{ backgroundColor: '#0b141a' }}>
        <div className="text-center">
          <p className="text-sm text-red-400 mb-2">Error al cargar los registros</p>
          <p className="text-xs text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ backgroundColor: '#0b141a' }}>
      {/* Header */}
      <div className="px-3 py-2.5 border-b border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gray-800/50 rounded-lg">
              <Users className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-white">
                Dashboard de Pacientes
              </h1>
              <p className="text-[10px] text-gray-400">
                Métricas y seguimiento de registros
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMetrics(!showMetrics)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                showMetrics 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Métricas
            </button>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-sm font-bold text-white">{registros.length}</span>
              <span className="text-[10px] text-gray-400">registros</span>
            </div>
          </div>
        </div>

        {/* Filtros y búsqueda */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
          {/* Búsqueda por nombre */}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-800/30 border border-gray-800/50 rounded-lg text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
              style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
            />
          </div>

          {/* Filtro por cliente */}
          <div className="relative">
            <User className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
            <select
              value={filterClientId}
              onChange={(e) => setFilterClientId(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-800/30 border border-gray-800/50 rounded-lg text-xs text-gray-200 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all appearance-none cursor-pointer"
              style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
            >
              <option value="">Todos los clientes</option>
              {clientesUnicos.map(({ id, label }) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </div>

          {/* Filtro por país */}
          <div className="relative">
            <MapPin className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
            <select
              value={filterPais}
              onChange={(e) => setFilterPais(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-800/30 border border-gray-800/50 rounded-lg text-xs text-gray-200 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all appearance-none cursor-pointer"
              style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
            >
              <option value="">Todos los países</option>
              {paisesUnicos.map(pais => (
                <option key={pais} value={pais}>{pais}</option>
              ))}
            </select>
          </div>

          {/* Filtro por test */}
          <div className="relative">
            <FileText className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
            <select
              value={filterTest}
              onChange={(e) => setFilterTest(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-800/30 border border-gray-800/50 rounded-lg text-xs text-gray-200 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all appearance-none cursor-pointer"
              style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
            >
              <option value="">Todos los tests</option>
              {testsUnicos.map(test => (
                <option key={test} value={test}>{test}</option>
              ))}
            </select>
          </div>

          {/* Botón limpiar filtros */}
          {(searchTerm || filterPais || filterTest || filterClientId) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterPais('');
                setFilterTest('');
                setFilterClientId('');
              }}
              className="px-3 py-2 bg-gray-800/50 hover:bg-gray-800 border border-gray-800/50 rounded-lg text-xs text-gray-300 transition-all"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Resultados */}
        <div className="mt-2 text-[10px] text-gray-400">
          Mostrando <span className="text-white font-semibold">{datosFiltrados.length}</span> de{' '}
          <span className="text-white font-semibold">{datos.length}</span> registros
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Dashboard de métricas */}
        {showMetrics && (
          <div className="flex-1 overflow-hidden border-b border-gray-800/50">
            <RegistroMetricsDashboard registros={registros} loading={loadingRegistros} />
          </div>
        )}

        {/* Tabla de pacientes - Área principal */}
        <div className={`overflow-y-auto ${showMetrics ? 'h-96' : 'flex-1'}`}>
          <div className="p-3">
            {datosFiltrados.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <Users className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                  <p className="text-xs text-gray-400">No se encontraron registros</p>
                  {(searchTerm || filterPais || filterTest || filterClientId) && (
                    <p className="text-[10px] text-gray-500 mt-1">
                      Intenta ajustar los filtros de búsqueda
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800/50">
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Paciente
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Cliente
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        País
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Test
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Institución
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Categoría
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        Precio
                      </th>
                      <th className="text-left py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                        Fecha
                      </th>
                      <th className="text-center py-2 px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {datosFiltrados.map((registro) => {
                      // Obtener nombre del cliente si existe la relación
                      const clienteNombre = registro.clients?.full_name || 
                                           registro.clients?.organization_name || 
                                           'N/A';
                      
                      return (
                        <tr
                          key={registro.id}
                          className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors"
                        >
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-200 font-medium block truncate max-w-[150px]" title={registro.paciente || 'N/A'}>
                              {registro.paciente || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400 block truncate max-w-[140px]" title={clienteNombre}>
                              {clienteNombre}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400 block truncate max-w-[100px]" title={registro.pais || 'N/A'}>
                              {registro.pais || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400 block truncate max-w-[120px]" title={registro.test || 'N/A'}>
                              {registro.test || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400 block truncate max-w-[150px]" title={registro.institución || 'N/A'}>
                              {registro.institución || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400 block truncate max-w-[120px]" title={registro.categoría || 'N/A'}>
                              {registro.categoría || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3">
                            <span className="text-xs text-gray-400">
                              {registro.precio || 'N/A'}
                            </span>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            <span className="text-xs text-gray-400">
                              {formatDate(registro.created_at)}
                            </span>
                          </td>
                        <td className="py-2 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            {registro.conversation_id && (
                              <button
                                onClick={() => onNavigateToConversation(registro.conversation_id)}
                                className="inline-flex items-center gap-1 px-2 py-1 bg-green-500 hover:bg-green-600 text-white text-[10px] font-medium rounded transition-all"
                                title="Ver conversación"
                              >
                                <MessageSquare className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              onClick={() => handleEdit(registro)}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white text-[10px] font-medium rounded transition-all"
                              title="Editar registro"
                            >
                              <Edit className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDelete(registro.id, registro.paciente)}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-[10px] font-medium rounded transition-all"
                              title="Eliminar registro"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de edición */}
      <EditRegistroModal
        registro={editingRegistro}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingRegistro(null);
        }}
        onSave={handleSaveEdit}
      />
    </div>
  );
};

export default PatientsDashboard;





