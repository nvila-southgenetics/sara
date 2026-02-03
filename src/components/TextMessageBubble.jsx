import React from 'react';
import { Bot, User } from 'lucide-react';

const TextMessageBubble = ({ mensaje, showHeader = true }) => {
  const isSara = mensaje.remitente === 'sara' || mensaje.sender === 'ai';
  
  // Función para filtrar contenido con METADATA
  const filtrarMetadata = (texto) => {
    if (!texto) return '';
    
    // Eliminar cualquier línea o bloque que contenga "METADATA" (case-insensitive)
    const lineas = texto.split('\n');
    const lineasFiltradas = lineas.filter(linea => 
      !linea.toUpperCase().includes('METADATA')
    );
    
    // También eliminar si el texto completo contiene "METADATA:" seguido de JSON
    let textoFiltrado = lineasFiltradas.join('\n');
    
    // Buscar y eliminar bloques JSON que empiecen con "METADATA:"
    textoFiltrado = textoFiltrado.replace(/METADATA\s*:[\s\S]*?(\n\n|\n$|$)/gi, '');
    textoFiltrado = textoFiltrado.replace(/METADATA\s*\{[\s\S]*?\}/gi, '');
    
    return textoFiltrado.trim();
  };
  
  const contenidoLimpio = filtrarMetadata(mensaje.texto || mensaje.content || '');

  return (
    <div className={`flex mb-1 ${isSara ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex gap-2 max-w-[75%] ${isSara ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar más pequeño - solo mostrar si showHeader es true */}
        {showHeader ? (
          <div className={`
            w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0
            ${isSara 
              ? 'bg-gradient-to-br from-green-500 to-green-600 text-white' 
              : 'bg-gray-700 text-gray-200'
            }
          `}>
            {isSara ? (
              <Bot className="w-4 h-4" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </div>
        ) : (
          <div className="w-7 flex-shrink-0"></div>
        )}

        {/* Mensaje estilo WhatsApp */}
        <div className="flex flex-col">
          {showHeader && (
            <div className={`flex items-center gap-1.5 mb-0.5 ${isSara ? 'justify-end' : 'justify-start'}`}>
              {isSara && (
                <span className="text-[10px] font-medium text-green-400">
                  Sara AI
                </span>
              )}
              {!isSara && (
                <span className="text-[10px] font-medium text-gray-400">
                  Cliente
                </span>
              )}
              <span className="text-[10px] text-gray-500">
                {mensaje.hora || mensaje.timestamp}
              </span>
            </div>
          )}
          
          <div className={`
            px-2.5 py-1.5 rounded-lg
            ${isSara 
              ? 'bg-[#005c4b] text-white rounded-tr-none' 
              : 'bg-[#202c33] text-gray-100 rounded-tl-none'
            }
            ${!showHeader ? 'mt-0.5' : ''}
          `}>
            <p className={`text-xs leading-relaxed whitespace-pre-wrap ${
              isSara ? 'text-white' : 'text-gray-100'
            }`}>
              {contenidoLimpio}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextMessageBubble;

