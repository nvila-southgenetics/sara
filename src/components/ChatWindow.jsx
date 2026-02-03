import React from 'react';
import { Shield, AlertTriangle } from 'lucide-react';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';

const ChatWindow = ({ chat, onIntervene }) => {
  if (!chat) {
    return (
      <div className="h-full flex items-center justify-center" style={{ backgroundColor: '#0b141a' }}>
        <div className="text-center max-w-md px-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-800/50" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
            <Shield className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-100 mb-2">
            Panel de Monitoreo
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Selecciona una conversación del panel lateral para comenzar a monitorear
            las interacciones de Sara con los clientes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#0b141a' }}>
      {/* Header avanzado */}
      <ChatHeader chat={chat} onIntervene={onIntervene} />

      {/* Área de mensajes - fondo WhatsApp modo oscuro */}
      <div className="flex-1 overflow-y-auto px-2 py-2" style={{ backgroundColor: '#0b141a' }}>
        <div className="max-w-4xl mx-auto" style={{ backgroundColor: '#0b141a' }}>
          <MessageList mensajes={chat.mensajes} />
        </div>
      </div>

      {/* Input de supervisión más compacto */}
      <div className="px-3 py-2 border-t border-gray-800/50" style={{ backgroundColor: '#0b141a' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-1.5 mb-1.5">
            <AlertTriangle className="w-3 h-3 text-yellow-400" />
            <span className="text-[10px] font-medium text-yellow-300">
              MODO SUPERVISOR: Solo lectura. Intervén para escribir.
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-800/30" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
            <div className="flex-1">
              <input
                type="text"
                disabled
                placeholder="Haz clic en 'Tomar Control del Chat' para escribir mensajes..."
                className="w-full bg-transparent text-gray-400 text-xs outline-none cursor-not-allowed"
              />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-yellow-300 px-2 py-1 rounded-md border border-yellow-800/30" style={{ backgroundColor: 'rgba(234, 179, 8, 0.1)' }}>
              <Shield className="w-3 h-3" />
              <span className="font-medium">Vista de Supervisor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
