import React from 'react';
import { Bot, User } from 'lucide-react';

const MessageBubble = ({ mensaje }) => {
  const isSara = mensaje.remitente === 'sara';

  return (
    <div className={`flex mb-4 ${isSara ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex gap-3 max-w-[75%] ${isSara ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
          ${isSara 
            ? 'bg-southgenetics-primary text-white' 
            : 'bg-gray-300 text-gray-700'
          }
        `}>
          {isSara ? (
            <Bot className="w-5 h-5" />
          ) : (
            <User className="w-5 h-5" />
          )}
        </div>

        {/* Mensaje */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-semibold ${
              isSara ? 'text-southgenetics-primary' : 'text-gray-600'
            }`}>
              {isSara ? 'Sara (AI Assistant)' : 'Cliente'}
            </span>
            <span className="text-xs text-gray-400">
              {mensaje.hora}
            </span>
          </div>
          
          <div className={`
            px-4 py-2 rounded-2xl shadow-sm
            ${isSara 
              ? 'bg-southgenetics-light text-gray-800 rounded-tr-sm' 
              : 'bg-gray-100 text-gray-800 rounded-tl-sm'
            }
          `}>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {mensaje.texto}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;


