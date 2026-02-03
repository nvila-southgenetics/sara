import React from 'react';
import { MessageCircle, Clock } from 'lucide-react';

const ChatItem = ({ chat, isSelected, onClick }) => {
  const estadoColor = chat.estado === 'activo' 
    ? 'bg-green-100 text-green-700 border-green-300' 
    : 'bg-gray-100 text-gray-600 border-gray-300';

  return (
    <div
      onClick={onClick}
      className={`
        p-4 border-b border-gray-200 cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'bg-southgenetics-light border-l-4 border-l-southgenetics-primary' 
          : 'hover:bg-gray-50'
        }
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {chat.cliente}
          </h3>
          <p className="text-xs text-gray-500 truncate">
            {chat.institucion}
          </p>
        </div>
        <div className="flex items-center gap-2 ml-2">
          <span className={`text-xs px-2 py-1 rounded-full border ${estadoColor}`}>
            {chat.estado === 'activo' ? 'Activo' : 'En espera'}
          </span>
        </div>
      </div>
      
      <div className="flex items-start gap-2 mt-2">
        <MessageCircle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-gray-600 line-clamp-2 flex-1">
          {chat.ultimoMensaje}
        </p>
      </div>
      
      <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
        <Clock className="w-3 h-3" />
        <span>{chat.ultimaHora}</span>
      </div>
    </div>
  );
};

export default ChatItem;


