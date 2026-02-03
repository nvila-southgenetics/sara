import React from 'react';
import { MessageCircle, Clock, Paperclip, Circle } from 'lucide-react';

const ChatCard = ({ chat, isSelected, onClick }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Función para filtrar METADATA del preview
  const filtrarMetadataPreview = (texto) => {
    if (!texto) return '';
    return texto.split('\n')
      .filter(linea => !linea.toUpperCase().includes('METADATA'))
      .join(' ')
      .replace(/METADATA\s*:[\s\S]*?(\n\n|\n$|$)/gi, '')
      .trim();
  };

  const lastMessage = chat.mensajes?.[chat.mensajes.length - 1];
  const isFileMessage = lastMessage?.type === 'file' || 
                       chat.ultimoMensaje?.includes('Archivo') || 
                       chat.ultimoMensaje?.includes('file');
  
  const ultimoMensajeLimpio = filtrarMetadataPreview(chat.ultimoMensaje || '');

  const estadoColor = chat.estado === 'activo' 
    ? 'bg-green-500' 
    : 'bg-yellow-500';

  return (
    <div
      onClick={onClick}
      className={`
        px-3 py-2.5 border-b border-gray-800/50 cursor-pointer transition-all duration-150
        ${isSelected 
          ? 'bg-gray-800/40' 
          : 'bg-[#0b141a] hover:bg-gray-800/30'
        }
      `}
      style={{ backgroundColor: isSelected ? 'rgba(55, 65, 81, 0.3)' : '#0b141a' }}
    >
      <div className="flex items-center gap-3">
        {/* Avatar más pequeño estilo WhatsApp */}
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-medium text-xs">
            {getInitials(chat.cliente)}
          </div>
          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${estadoColor} rounded-full border-2 border-[#0b141a]`} />
        </div>

        {/* Contenido más compacto */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-100 truncate text-sm leading-tight">
                {chat.cliente}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 ml-2 flex-shrink-0">
              <span className="text-[10px] text-gray-500">
                {chat.ultimaHora}
              </span>
            </div>
          </div>
          
          {/* Preview del mensaje más compacto */}
          <div className="flex items-center gap-1.5 mt-0.5">
            {isFileMessage ? (
              <>
                <Paperclip className="w-3 h-3 text-gray-500 flex-shrink-0" />
                <span className="text-xs text-gray-400 truncate">Archivo adjunto</span>
              </>
            ) : (
              <p className="text-xs text-gray-400 truncate flex-1">
                {ultimoMensajeLimpio || 'Sin mensajes'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatCard;

