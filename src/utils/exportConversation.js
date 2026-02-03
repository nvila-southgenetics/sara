// Función para exportar una conversación a HTML
export const exportConversationToHTML = (chat) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  };

  // Agrupar mensajes por fecha
  const messagesByDate = {};
  chat.mensajes.forEach(msg => {
    const date = new Date(msg.created_at || msg.timestamp);
    const dateKey = date.toDateString();
    if (!messagesByDate[dateKey]) {
      messagesByDate[dateKey] = [];
    }
    messagesByDate[dateKey].push(msg);
  });

  // Generar HTML de mensajes
  let messagesHTML = '';
  Object.keys(messagesByDate).sort().forEach(dateKey => {
    const date = new Date(dateKey);
    const dateStr = date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    messagesHTML += `
      <div style="text-align: center; margin: 24px 0;">
        <span style="background-color: #1a1a1a; color: #9ca3af; padding: 8px 16px; border-radius: 16px; font-size: 13px; font-weight: 500;">
          ${dateStr}
        </span>
      </div>
    `;

    messagesByDate[dateKey].forEach((msg, index) => {
      const isSara = msg.remitente === 'sara' || msg.sender === 'ai';
      const previousMsg = index > 0 ? messagesByDate[dateKey][index - 1] : null;
      const showHeader = !previousMsg || previousMsg.remitente !== msg.remitente;

      if (msg.type === 'file') {
        let fileInfo = {};
        if (msg.fileName) {
          fileInfo = {
            fileName: msg.fileName,
            fileType: msg.fileType || 'file',
            fileSize: msg.fileSize || 'N/A'
          };
        } else if (msg.content) {
          try {
            const parsed = JSON.parse(msg.content);
            fileInfo = {
              fileName: parsed.fileName || parsed.name || 'archivo',
              fileType: parsed.fileType || parsed.type || 'file',
              fileSize: parsed.fileSize || parsed.size || 'N/A'
            };
          } catch {
            fileInfo = {
              fileName: msg.content,
              fileType: 'file',
              fileSize: 'N/A'
            };
          }
        }

        messagesHTML += `
          <div style="margin-bottom: 16px; ${isSara ? 'text-align: right;' : 'text-align: left;'}">
            ${showHeader ? `
              <div style="margin-bottom: 6px; ${isSara ? 'text-align: right;' : 'text-align: left;'}">
                <span style="font-size: 12px; font-weight: 600; color: ${isSara ? '#10b981' : '#d1d5db'}; margin-right: 8px;">
                  ${isSara ? 'Sara AI' : 'Cliente'}
                </span>
                <span style="font-size: 11px; color: #6b7280;">
                  ${formatTime(msg.created_at || msg.timestamp)}
                </span>
              </div>
            ` : ''}
            <div style="display: inline-block; max-width: 70%; background-color: ${isSara ? '#10b981' : '#374151'}; border-radius: 12px; padding: 12px 16px; ${isSara ? 'margin-left: auto;' : 'margin-right: auto;'}">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 20px;">${fileInfo.fileType === 'pdf' ? '📄' : fileInfo.fileType?.includes('image') ? '🖼️' : '📎'}</span>
                <div style="flex: 1; min-width: 0;">
                  <div style="font-weight: 600; font-size: 14px; color: #ffffff; margin-bottom: 4px; word-break: break-word;">
                    ${fileInfo.fileName}
                  </div>
                  <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7);">
                    ${fileInfo.fileSize}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        // Filtrar METADATA del contenido
        let content = msg.texto || msg.content || '';
        content = content.split('\n')
          .filter(linea => !linea.toUpperCase().includes('METADATA'))
          .join('\n')
          .replace(/METADATA\s*:[\s\S]*?(\n\n|\n$|$)/gi, '')
          .trim();

        // Verificar si es una venta completada
        if (content.toLowerCase().includes('terminado:si') || content.toLowerCase().includes('terminado: sí')) {
          messagesHTML += `
            <div style="text-align: center; margin: 32px 0;">
              <div style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 12px; padding: 12px 20px;">
                <span style="color: #10b981; font-weight: 600; font-size: 14px;">✅ Venta registrada</span>
                <span style="color: #6ee7b7; font-size: 12px; margin-left: 8px;">
                  ${formatTime(msg.created_at || msg.timestamp)}
                </span>
              </div>
            </div>
          `;
        } else {
          messagesHTML += `
            <div style="margin-bottom: 16px; ${isSara ? 'text-align: right;' : 'text-align: left;'}">
              ${showHeader ? `
                <div style="margin-bottom: 6px; ${isSara ? 'text-align: right;' : 'text-align: left;'}">
                  <span style="font-size: 12px; font-weight: 600; color: ${isSara ? '#10b981' : '#d1d5db'}; margin-right: 8px;">
                    ${isSara ? 'Sara AI' : 'Cliente'}
                  </span>
                  <span style="font-size: 11px; color: #6b7280;">
                    ${formatTime(msg.created_at || msg.timestamp)}
                  </span>
                </div>
              ` : ''}
              <div style="display: inline-block; max-width: 70%; background-color: ${isSara ? '#10b981' : '#f9fafb'}; color: ${isSara ? '#ffffff' : '#111827'}; border-radius: 12px; padding: 12px 16px; ${isSara ? 'margin-left: auto;' : 'margin-right: auto;'} word-wrap: break-word;">
                <div style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
                  ${content.replace(/\n/g, '<br>')}
                </div>
              </div>
            </div>
          `;
        }
      }
    });
  });

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Conversación - ${chat.cliente}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
      background-color: #000000;
      color: #f3f4f6;
      padding: 20px;
      line-height: 1.6;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .header {
      background-color: #1a1a1a;
      border: 1px solid #374151;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 24px;
    }
    .header h1 {
      font-size: 22px;
      font-weight: bold;
      color: #f3f4f6;
      margin-bottom: 16px;
    }
    .header-info {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 14px;
      color: #9ca3af;
    }
    .header-info span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .messages {
      padding: 0;
    }
    @media (max-width: 600px) {
      body {
        padding: 12px;
      }
      .header {
        padding: 16px;
      }
      .header h1 {
        font-size: 18px;
      }
      .header-info {
        font-size: 12px;
        gap: 12px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${chat.cliente}</h1>
      <div class="header-info">
        ${chat.phone_number ? `<span>📞 ${chat.phone_number}</span>` : ''}
        ${chat.institucion ? `<span>🏢 ${chat.institucion}</span>` : ''}
        ${chat.email ? `<span>✉️ ${chat.email}</span>` : ''}
      </div>
    </div>
    <div class="messages">
      ${messagesHTML}
    </div>
  </div>
</body>
</html>`;

  return html;
};

