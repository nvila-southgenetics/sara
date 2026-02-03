import React, { useEffect, useRef } from 'react';
import TextMessageBubble from './TextMessageBubble';
import FileMessageComponent from './FileMessageComponent';
import DateSeparator from './DateSeparator';
import SaleNotification from './SaleNotification';

const MessageList = ({ mensajes }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [mensajes]);

  if (!mensajes || mensajes.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">No hay mensajes en esta conversación</p>
        <p className="text-sm mt-2 text-gray-500">Los mensajes aparecerán aquí cuando se inicie la conversación</p>
      </div>
    );
  }

  // Agrupar mensajes por fecha y detectar mensajes consecutivos del mismo remitente
  const groupedMessages = [];
  let currentDate = null;
  let previousSender = null;

  mensajes.forEach((mensaje, index) => {
    const messageDate = new Date(mensaje.created_at || mensaje.timestamp || Date.now());
    const dateKey = messageDate.toDateString();
    const currentSender = mensaje.remitente || mensaje.sender;

    if (dateKey !== currentDate) {
      currentDate = dateKey;
      groupedMessages.push({
        type: 'date',
        date: messageDate
      });
      // Al cambiar de fecha, resetear el sender anterior
      previousSender = null;
    }

    // Determinar si debe mostrar el header (avatar, nombre, hora)
    // Mostrar header si:
    // 1. Es el primer mensaje después de un separador de fecha
    // 2. El remitente es diferente al anterior
    // 3. El mensaje anterior era un separador de fecha
    const showHeader = previousSender === null || previousSender !== currentSender;

    groupedMessages.push({
      type: 'message',
      data: mensaje,
      showHeader: showHeader
    });

    previousSender = currentSender;
  });

  return (
    <div className="space-y-0.5" style={{ backgroundColor: '#0b141a' }}>
      {groupedMessages.map((item, index) => {
        if (item.type === 'date') {
          return <DateSeparator key={`date-${index}`} date={item.date} />;
        }

        const mensaje = item.data;
        
        // Verificar si el mensaje contiene "Terminado:si"
        const mensajeTexto = mensaje.texto || mensaje.content || '';
        const isSaleCompleted = mensajeTexto.toLowerCase().includes('terminado:si') || 
                               mensajeTexto.toLowerCase().includes('terminado: sí');
        
        // Si es una venta completada, mostrar notificación en lugar del mensaje
        if (isSaleCompleted) {
          return (
            <SaleNotification 
              key={mensaje.id || `sale-${index}`} 
              timestamp={mensaje.hora || mensaje.timestamp}
            />
          );
        }

        const isFile = mensaje.type === 'file' || mensaje.fileName;
        const showHeader = item.showHeader !== false; // Por defecto true si no se especifica

        return (
          <div key={mensaje.id || index}>
            {isFile ? (
              <FileMessageComponent mensaje={mensaje} showHeader={showHeader} />
            ) : (
              <TextMessageBubble mensaje={mensaje} showHeader={showHeader} />
            )}
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;

