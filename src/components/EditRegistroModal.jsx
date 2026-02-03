import React, { useState, useEffect } from 'react';
import { X, Save, Loader2 } from 'lucide-react';

const EditRegistroModal = ({ registro, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    paciente: '',
    pais: '',
    test: '',
    institución: '',
    categoría: '',
    médico: '',
    precio: '',
    url_contacto: '',
    url_oportunidad: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (registro && isOpen) {
      setFormData({
        paciente: registro.paciente || '',
        pais: registro.pais || '',
        test: registro.test || '',
        institución: registro.institución || '',
        categoría: registro.categoría || '',
        médico: registro.médico || '',
        precio: registro.precio || '',
        url_contacto: registro.url_contacto || '',
        url_oportunidad: registro.url_oportunidad || ''
      });
      setError(null);
    }
  }, [registro, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await onSave(registro.id, formData);
      onClose();
    } catch (err) {
      setError(err.message || 'Error al guardar los cambios');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div 
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg border border-gray-800/50 p-4"
        style={{ backgroundColor: '#0b141a' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800/50">
          <h2 className="text-base font-semibold text-white">Editar Registro</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-800/50 transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="p-2 rounded-lg bg-red-500/20 border border-red-500/50">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Paciente</label>
              <input
                type="text"
                name="paciente"
                value={formData.paciente}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">País</label>
              <input
                type="text"
                name="pais"
                value={formData.pais}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Test</label>
              <input
                type="text"
                name="test"
                value={formData.test}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Institución</label>
              <input
                type="text"
                name="institución"
                value={formData.institución}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Categoría</label>
              <input
                type="text"
                name="categoría"
                value={formData.categoría}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Médico</label>
              <input
                type="text"
                name="médico"
                value={formData.médico}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Precio</label>
              <input
                type="text"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">URL Contacto</label>
              <input
                type="text"
                name="url_contacto"
                value={formData.url_contacto}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs text-gray-400 mb-1">URL Oportunidad</label>
              <input
                type="text"
                name="url_oportunidad"
                value={formData.url_oportunidad}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-200 border border-gray-800/50 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
                style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-800/50">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 hover:bg-gray-800/50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-green-500 text-white hover:bg-green-600 transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="w-3 h-3" />
                  Guardar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRegistroModal;
