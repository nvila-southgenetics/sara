import React from 'react';
import { FileText, Image, File, Download, Bot, User } from 'lucide-react';

const FileMessageComponent = ({ mensaje, showHeader = true }) => {
  const isSara = mensaje.remitente === 'sara' || mensaje.sender === 'ai';

  // Determinar el tipo de archivo y su icono
  const getFileIcon = (fileType, fileName) => {
    const type = fileType || fileName?.split('.').pop()?.toLowerCase();
    
    switch (type) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-400" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
      case 'image':
        return <Image className="w-5 h-5 text-blue-400" />;
      default:
        return <File className="w-5 h-5 text-gray-400" />;
    }
  };

  // Extraer información del archivo
  // Si viene de la BD, puede estar en content como JSON o en campos separados
  let fileInfo = {};
  if (mensaje.fileName || mensaje.fileName) {
    fileInfo = {
      fileName: mensaje.fileName || 'archivo',
      fileType: mensaje.fileType || 'file',
      fileSize: mensaje.fileSize || 'N/A'
    };
  } else if (mensaje.content) {
    // Intentar parsear si viene como JSON string
    try {
      const parsed = JSON.parse(mensaje.content);
      fileInfo = {
        fileName: parsed.fileName || parsed.name || 'archivo',
        fileType: parsed.fileType || parsed.type || 'file',
        fileSize: parsed.fileSize || parsed.size || 'N/A'
      };
    } catch {
      // Si no es JSON, usar el content como nombre
      fileInfo = {
        fileName: mensaje.content,
        fileType: 'file',
        fileSize: 'N/A'
      };
    }
  }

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

        {/* Contenedor del mensaje */}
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

          {/* Tarjeta de archivo más compacta estilo WhatsApp */}
          <div className={`
            flex items-center gap-2.5 px-2.5 py-2 rounded-lg
            ${isSara 
              ? 'bg-[#005c4b]' 
              : 'bg-[#202c33]'
            }
            ${!showHeader ? 'mt-0.5' : ''}
          `}>
            {/* Icono del archivo más pequeño */}
            <div className="flex-shrink-0">
              {getFileIcon(fileInfo.fileType, fileInfo.fileName)}
            </div>

            {/* Información del archivo */}
            <div className="flex-1 min-w-0">
              <p className={`font-medium text-xs truncate ${
                isSara ? 'text-white' : 'text-gray-100'
              }`}>
                {fileInfo.fileName}
              </p>
              <p className={`text-[10px] mt-0.5 ${
                isSara ? 'text-green-100' : 'text-gray-400'
              }`}>
                {fileInfo.fileSize}
              </p>
            </div>

            {/* Icono de descarga más pequeño */}
            <div className="flex-shrink-0">
              <button className={`p-1 rounded transition-colors ${
                isSara 
                  ? 'hover:bg-[#006d5a]' 
                  : 'hover:bg-[#2a3942]'
              }`}>
                <Download className={`w-3.5 h-3.5 ${
                  isSara ? 'text-white' : 'text-gray-300'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileMessageComponent;

