import React from 'react';
import { Search, MessageSquare, Circle } from 'lucide-react';

const SidebarHeader = ({ totalChats, activeChats }) => {
  const isOnline = true; // Puede venir de un estado global o prop

  return (
    <div className="px-3 py-3 border-b border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
      <div className="flex items-center gap-2.5 mb-3">
        <div className="p-2 bg-gray-800/50 rounded-lg">
          <MessageSquare className="w-5 h-5 text-green-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-semibold text-white truncate">
            Panel de Supervisión Sara
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="flex items-center gap-1">
              <Circle 
                className={`w-1.5 h-1.5 ${isOnline ? 'fill-green-400 text-green-400' : 'fill-gray-500 text-gray-500'}`} 
              />
              <span className="text-[10px] text-gray-400">
                {isOnline ? 'Sara Online' : 'Sara Offline'}
              </span>
            </div>
            <span className="text-gray-600 text-[10px]">•</span>
            <span className="text-[10px] text-gray-400">
              {activeChats} activas
            </span>
          </div>
        </div>
      </div>

      {/* Barra de búsqueda más compacta */}
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar conversaciones..."
          className="w-full pl-9 pr-3 py-2 bg-gray-800/30 border border-gray-800/50 rounded-lg text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 focus:border-green-500/30 transition-all"
          style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}
        />
      </div>
    </div>
  );
};

export default SidebarHeader;

