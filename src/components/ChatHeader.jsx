import React from 'react';
import { User, Mail, Building2, AlertCircle, Shield, Phone, Download } from 'lucide-react';
import { exportConversationToHTML } from '../utils/exportConversation';

const ChatHeader = ({ chat, onIntervene }) => {
  if (!chat) return null;

  const estadoColor = chat.estado === 'activo' 
    ? 'bg-green-100 text-green-700 border-green-300' 
    : chat.estado === 'intervention_needed'
    ? 'bg-orange-100 text-orange-700 border-orange-300'
    : 'bg-yellow-100 text-yellow-700 border-yellow-300';

  const estadoText = chat.estado === 'activo' 
    ? 'Activo' 
    : chat.estado === 'intervention_needed'
    ? 'Requiere Atención'
    : 'En espera';

  const handleExport = () => {
    const html = exportConversationToHTML(chat);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `conversacion-${chat.cliente.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="px-3 py-2.5 border-b border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Avatar más pequeño */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
              {chat.cliente
                .split(' ')
                .map(n => n[0])
                .join('')
                .toUpperCase()
                .substring(0, 2)}
            </div>

            {/* Información del cliente más compacta */}
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-gray-100 truncate">
                {chat.cliente}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                {chat.phone_number && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-gray-500" />
                    <span className="text-[10px] text-gray-400 truncate">{chat.phone_number}</span>
                  </div>
                )}
                {chat.institucion && (
                  <div className="flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-gray-500" />
                    <span className="text-[10px] text-gray-400 truncate">{chat.institucion}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Botones de acción más compactos */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-[10px] px-2 py-1 rounded-full border font-medium ${estadoColor}`}>
              {estadoText}
            </span>
            <button
              onClick={handleExport}
              className="px-2.5 py-1.5 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all text-xs font-medium flex items-center gap-1.5"
              title="Exportar conversación"
            >
              <Download className="w-3 h-3" />
              <span className="hidden sm:inline">Exportar</span>
            </button>
            <button
              onClick={onIntervene}
              className="px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-xs font-medium flex items-center gap-1.5"
            >
              <Shield className="w-3 h-3" />
              <span className="hidden sm:inline">Tomar Control</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;

