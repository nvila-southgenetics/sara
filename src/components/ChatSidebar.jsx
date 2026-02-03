import React from 'react';
import SidebarHeader from './SidebarHeader';
import ChatCard from './ChatCard';

const ChatSidebar = ({ chats, selectedChatId, onSelectChat }) => {
  const activeChats = chats.filter(c => c.estado === 'activo').length;

  return (
    <div className="h-full flex flex-col border-r border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
      {/* Header mejorado */}
      <SidebarHeader totalChats={chats.length} activeChats={activeChats} />

      {/* Lista de chats */}
      <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#0b141a' }}>
        {chats.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <p className="text-sm">No hay conversaciones activas</p>
            <p className="text-xs text-gray-500 mt-2">
              Las nuevas conversaciones aparecerán aquí
            </p>
          </div>
        ) : (
          chats.map((chat) => (
            <ChatCard
              key={chat.id}
              chat={chat}
              isSelected={selectedChatId === chat.id}
              onClick={() => onSelectChat(chat.id)}
            />
          ))
        )}
      </div>

      {/* Footer con estadísticas más compacto */}
      <div className="px-3 py-2 border-t border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-gray-400">
            {activeChats} activos
          </span>
          <span className="text-gray-500">
            {chats.filter(c => c.estado === 'en_espera').length} en espera
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
