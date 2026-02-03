import React, { useMemo } from 'react';
import { 
  Users, 
  TrendingUp, 
  Globe, 
  FileText, 
  Building2,
  DollarSign,
  Calendar,
  BarChart3,
  Loader2
} from 'lucide-react';

const RegistroMetricsDashboard = ({ registros, loading }) => {
  // Calcular métricas
  const metrics = useMemo(() => {
    if (!registros || registros.length === 0) {
      return {
        total: 0,
        porPais: [],
        porTest: [],
        porInstitucion: [],
        porCategoria: [],
        ingresosTotales: 0,
        porFecha: [],
        topInstituciones: [],
        topTests: []
      };
    }

    // Total de registros
    const total = registros.length;

    // Por país
    const porPaisMap = {};
    registros.forEach(r => {
      const pais = r.pais || 'Sin país';
      porPaisMap[pais] = (porPaisMap[pais] || 0) + 1;
    });
    const porPais = Object.entries(porPaisMap)
      .map(([pais, cantidad]) => ({ pais, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad);

    // Por test
    const porTestMap = {};
    registros.forEach(r => {
      const test = r.test || 'Sin test';
      porTestMap[test] = (porTestMap[test] || 0) + 1;
    });
    const porTest = Object.entries(porTestMap)
      .map(([test, cantidad]) => ({ test, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad);

    // Por institución
    const porInstitucionMap = {};
    registros.forEach(r => {
      const institucion = r.institución || 'Sin institución';
      porInstitucionMap[institucion] = (porInstitucionMap[institucion] || 0) + 1;
    });
    const porInstitucion = Object.entries(porInstitucionMap)
      .map(([institucion, cantidad]) => ({ institucion, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad);

    // Por categoría
    const porCategoriaMap = {};
    registros.forEach(r => {
      const categoria = r.categoría || 'Sin categoría';
      porCategoriaMap[categoria] = (porCategoriaMap[categoria] || 0) + 1;
    });
    const porCategoria = Object.entries(porCategoriaMap)
      .map(([categoria, cantidad]) => ({ categoria, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad);

    // Ingresos totales (sumar precios)
    const ingresosTotales = registros.reduce((sum, r) => {
      if (r.precio) {
        // Intentar extraer número del precio (puede venir como string con símbolos)
        const precioNum = parseFloat(r.precio.toString().replace(/[^0-9.]/g, ''));
        return sum + (isNaN(precioNum) ? 0 : precioNum);
      }
      return sum;
    }, 0);

    // Por fecha (agrupar por día)
    const porFechaMap = {};
    registros.forEach(r => {
      if (r.created_at) {
        const fecha = new Date(r.created_at).toLocaleDateString('es-ES');
        porFechaMap[fecha] = (porFechaMap[fecha] || 0) + 1;
      }
    });
    const porFecha = Object.entries(porFechaMap)
      .map(([fecha, cantidad]) => ({ fecha, cantidad }))
      .sort((a, b) => new Date(a.fecha.split('/').reverse().join('-')) - new Date(b.fecha.split('/').reverse().join('-')));

    // Top 5 instituciones
    const topInstituciones = porInstitucion.slice(0, 5);

    // Top 5 tests
    const topTests = porTest.slice(0, 5);

    return {
      total,
      porPais,
      porTest,
      porInstitucion,
      porCategoria,
      ingresosTotales,
      porFecha,
      topInstituciones,
      topTests
    };
  }, [registros]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center" style={{ backgroundColor: '#0b141a' }}>
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-green-400 animate-spin mx-auto mb-2" />
          <p className="text-xs text-gray-400">Cargando métricas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4" style={{ backgroundColor: '#0b141a' }}>
      {/* Tarjetas de métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {/* Total de pacientes */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="p-1.5 rounded-lg bg-green-500/20">
              <Users className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-1">Total Registrados</p>
          <p className="text-xl font-bold text-white">{metrics.total}</p>
        </div>

        {/* Ingresos totales */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="p-1.5 rounded-lg bg-green-500/20">
              <DollarSign className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-1">Ingresos Totales</p>
          <p className="text-xl font-bold text-white">
            ${metrics.ingresosTotales.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        {/* Países únicos */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="p-1.5 rounded-lg bg-green-500/20">
              <Globe className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-1">Países</p>
          <p className="text-xl font-bold text-white">{metrics.porPais.length}</p>
        </div>

        {/* Tests únicos */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="p-1.5 rounded-lg bg-green-500/20">
              <FileText className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-1">Tipos de Test</p>
          <p className="text-xl font-bold text-white">{metrics.porTest.length}</p>
        </div>
      </div>

      {/* Gráficos y listas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">
        {/* Top Países */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-semibold text-white">Pacientes por País</h3>
          </div>
          <div className="space-y-2">
            {metrics.porPais.slice(0, 5).map(({ pais, cantidad }) => (
              <div key={pais} className="flex items-center justify-between">
                <span className="text-xs text-gray-300 truncate flex-1">{pais}</span>
                <div className="flex items-center gap-2 ml-2">
                  <div className="w-20 h-1.5 rounded-full bg-gray-800">
                    <div 
                      className="h-full rounded-full bg-green-500" 
                      style={{ width: `${(cantidad / metrics.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-green-400 w-8 text-right">{cantidad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Tests */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-semibold text-white">Tests Más Solicitados</h3>
          </div>
          <div className="space-y-2">
            {metrics.topTests.map(({ test, cantidad }) => (
              <div key={test} className="flex items-center justify-between">
                <span className="text-xs text-gray-300 truncate flex-1">{test}</span>
                <div className="flex items-center gap-2 ml-2">
                  <div className="w-20 h-1.5 rounded-full bg-gray-800">
                    <div 
                      className="h-full rounded-full bg-green-500" 
                      style={{ width: `${(cantidad / metrics.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-green-400 w-8 text-right">{cantidad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Instituciones */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-semibold text-white">Top Instituciones</h3>
          </div>
          <div className="space-y-2">
            {metrics.topInstituciones.map(({ institucion, cantidad }) => (
              <div key={institucion} className="flex items-center justify-between">
                <span className="text-xs text-gray-300 truncate flex-1">{institucion}</span>
                <div className="flex items-center gap-2 ml-2">
                  <div className="w-20 h-1.5 rounded-full bg-gray-800">
                    <div 
                      className="h-full rounded-full bg-green-500" 
                      style={{ width: `${(cantidad / metrics.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-green-400 w-8 text-right">{cantidad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Por Categoría */}
        <div className="p-3 rounded-lg border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-semibold text-white">Por Categoría</h3>
          </div>
          <div className="space-y-2">
            {metrics.porCategoria.slice(0, 5).map(({ categoria, cantidad }) => (
              <div key={categoria} className="flex items-center justify-between">
                <span className="text-xs text-gray-300 truncate flex-1">{categoria}</span>
                <div className="flex items-center gap-2 ml-2">
                  <div className="w-20 h-1.5 rounded-full bg-gray-800">
                    <div 
                      className="h-full rounded-full bg-green-500" 
                      style={{ width: `${(cantidad / metrics.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-green-400 w-8 text-right">{cantidad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Evolución temporal */}
      {metrics.porFecha.length > 0 && (
        <div className="p-3 rounded-lg border border-gray-800/50 mb-4" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-semibold text-white">Evolución Temporal</h3>
          </div>
          <div className="flex items-end gap-1 h-32">
            {metrics.porFecha.slice(-14).map(({ fecha, cantidad }) => {
              const maxCantidad = Math.max(...metrics.porFecha.map(f => f.cantidad));
              return (
                <div key={fecha} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full rounded-t bg-green-500 transition-all hover:bg-green-400"
                    style={{ height: `${(cantidad / maxCantidad) * 100}%` }}
                    title={`${fecha}: ${cantidad} pacientes`}
                  />
                  <span className="text-[9px] text-gray-500 transform -rotate-45 origin-top-left whitespace-nowrap">
                    {new Date(fecha.split('/').reverse().join('-')).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistroMetricsDashboard;
