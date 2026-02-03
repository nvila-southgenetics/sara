import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useConversations = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchConversations();

    // Suscribirse a cambios en tiempo real
    const channel = supabase
      .channel('conversations-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations'
        },
        () => {
          fetchConversations();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages'
        },
        async (payload) => {
          // Agregar el nuevo mensaje sin recargar todo
          await handleNewMessage(payload.new);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      
      // Obtener conversaciones con información del cliente
      const { data: conversationsData, error: conversationsError } = await supabase
        .from('conversations')
        .select(`
          *,
          clients (
            id,
            full_name,
            organization_name,
            email,
            phone_number
          )
        `)
        .order('last_message_at', { ascending: false });

      if (conversationsError) throw conversationsError;

      // Para cada conversación, obtener los mensajes
      const conversationsWithMessages = await Promise.all(
        conversationsData.map(async (conv) => {
          const { data: messagesData, error: messagesError } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: true });

          if (messagesError) throw messagesError;

          // Formatear mensajes
          const formattedMessages = messagesData.map(msg => {
            const baseMessage = {
              id: msg.id,
              conversation_id: conv.id,
              remitente: msg.sender_type === 'ai' ? 'sara' : 'cliente',
              sender: msg.sender_type,
              hora: formatTime(msg.created_at),
              timestamp: msg.created_at,
              created_at: msg.created_at,
              type: msg.type || 'text'
            };

            // Si es archivo, intentar parsear el contenido
            if (msg.type === 'file' && msg.content) {
              try {
                const fileData = JSON.parse(msg.content);
                return {
                  ...baseMessage,
                  fileName: fileData.fileName || fileData.name,
                  fileType: fileData.fileType || fileData.type,
                  fileSize: fileData.fileSize || fileData.size,
                  content: msg.content
                };
              } catch {
                // Si no es JSON válido, usar el content como nombre
                return {
                  ...baseMessage,
                  fileName: msg.content,
                  fileType: 'file',
                  fileSize: 'N/A'
                };
              }
            }

            // Mensaje de texto normal
            return {
              ...baseMessage,
              texto: msg.content,
              content: msg.content
            };
          });

          return {
            id: conv.id,
            phone_number: conv.clients?.phone_number,
            cliente: conv.clients?.full_name || 'Cliente desconocido',
            institucion: conv.clients?.organization_name || '',
            email: conv.clients?.email || '',
            ultimaHora: formatTime(conv.last_message_at),
            last_message_at: conv.last_message_at,
            estado: conv.status === 'active' || conv.status === 'intervention_needed' 
              ? (conv.status === 'intervention_needed' ? 'intervention_needed' : 'activo')
              : 'en_espera',
            mensajes: formattedMessages
          };
        })
      );

      // Agrupar conversaciones por número de teléfono
      const conversationsByPhone = {};
      
      conversationsWithMessages.forEach(conv => {
        const phoneKey = conv.phone_number?.toString() || 'sin-telefono';
        
        if (!conversationsByPhone[phoneKey]) {
          conversationsByPhone[phoneKey] = {
            phone_number: conv.phone_number,
            cliente: conv.cliente,
            institucion: conv.institucion,
            email: conv.email,
            conversaciones: [],
            mensajes: [],
            estados: []
          };
        }
        
        conversationsByPhone[phoneKey].conversaciones.push(conv);
        conversationsByPhone[phoneKey].mensajes.push(...conv.mensajes);
        conversationsByPhone[phoneKey].estados.push(conv.estado);
      });

      // Crear un solo chat por número de teléfono con todos los mensajes combinados
      const mergedConversations = Object.values(conversationsByPhone).map(group => {
        // Ordenar todos los mensajes por fecha (cronológicamente)
        const allMessages = group.mensajes.sort((a, b) => {
          const dateA = new Date(a.created_at || a.timestamp);
          const dateB = new Date(b.created_at || b.timestamp);
          return dateA - dateB;
        });

        // Obtener el último mensaje para el preview
        const lastMessage = allMessages[allMessages.length - 1];
        let ultimoMensajePreview = 'Sin mensajes';
        if (lastMessage) {
          if (lastMessage.type === 'file') {
            try {
              const fileData = JSON.parse(lastMessage.content);
              ultimoMensajePreview = `Archivo: ${fileData.fileName || 'archivo adjunto'}`;
            } catch {
              ultimoMensajePreview = 'Archivo adjunto';
            }
          } else {
            ultimoMensajePreview = lastMessage.content?.substring(0, 100) || 'Sin mensajes';
          }
        }

        // Determinar el estado más reciente (prioridad: intervention_needed > activo > en_espera)
        let estadoFinal = 'en_espera';
        if (group.estados.includes('intervention_needed')) {
          estadoFinal = 'intervention_needed';
        } else if (group.estados.includes('activo')) {
          estadoFinal = 'activo';
        }

        // Obtener la última hora de todas las conversaciones
        const lastMessageAt = group.conversaciones
          .map(c => new Date(c.last_message_at))
          .sort((a, b) => b - a)[0];

        return {
          id: `phone-${group.phone_number || 'sin-telefono'}`, // ID único por teléfono
          phone_number: group.phone_number,
          cliente: group.cliente,
          institucion: group.institucion,
          email: group.email,
          ultimoMensaje: ultimoMensajePreview,
          ultimaHora: formatTime(lastMessageAt),
          last_message_at: lastMessageAt, // Guardar la fecha para ordenar
          estado: estadoFinal,
          mensajes: allMessages,
          conversation_ids: group.conversaciones.map(c => c.id) // Guardar IDs originales para referencia
        };
      });

      // Ordenar por última hora de mensaje (más reciente primero)
      mergedConversations.sort((a, b) => {
        const dateA = new Date(a.last_message_at);
        const dateB = new Date(b.last_message_at);
        return dateB - dateA;
      });

      setConversations(mergedConversations);
      setError(null);
    } catch (err) {
      console.error('Error fetching conversations:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNewMessage = async (newMessage) => {
    try {
      // Obtener información de la conversación y cliente
      const { data: conversationData, error: convError } = await supabase
        .from('conversations')
        .select(`
          *,
          clients (
            id,
            full_name,
            organization_name,
            email,
            phone_number
          )
        `)
        .eq('id', newMessage.conversation_id)
        .single();

      if (convError) throw convError;

      // Formatear el nuevo mensaje
      const baseMessage = {
        id: newMessage.id,
        conversation_id: newMessage.conversation_id,
        remitente: newMessage.sender_type === 'ai' ? 'sara' : 'cliente',
        sender: newMessage.sender_type,
        hora: formatTime(newMessage.created_at),
        timestamp: newMessage.created_at,
        created_at: newMessage.created_at,
        type: newMessage.type || 'text'
      };

      let formattedMessage;
      if (newMessage.type === 'file' && newMessage.content) {
        try {
          const fileData = JSON.parse(newMessage.content);
          formattedMessage = {
            ...baseMessage,
            fileName: fileData.fileName || fileData.name,
            fileType: fileData.fileType || fileData.type,
            fileSize: fileData.fileSize || fileData.size,
            content: newMessage.content
          };
        } catch {
          formattedMessage = {
            ...baseMessage,
            fileName: newMessage.content,
            fileType: 'file',
            fileSize: 'N/A'
          };
        }
      } else {
        formattedMessage = {
          ...baseMessage,
          texto: newMessage.content,
          content: newMessage.content
        };
      }

      // Actualizar el estado agregando el nuevo mensaje
      setConversations(prevConversations => {
        const phoneNumber = conversationData.clients?.phone_number;
        const phoneKey = phoneNumber?.toString() || 'sin-telefono';
        
        return prevConversations.map(conv => {
          // Si es la conversación correspondiente
          if (conv.phone_number === phoneNumber || 
              (phoneKey === 'sin-telefono' && !conv.phone_number)) {
            // Verificar si el mensaje ya existe (evitar duplicados)
            const messageExists = conv.mensajes.some(m => m.id === newMessage.id);
            if (messageExists) return conv;

            // Agregar el nuevo mensaje
            const updatedMessages = [...conv.mensajes, formattedMessage].sort((a, b) => {
              const dateA = new Date(a.created_at || a.timestamp);
              const dateB = new Date(b.created_at || b.timestamp);
              return dateA - dateB;
            });

            // Actualizar preview del último mensaje
            const lastMessage = updatedMessages[updatedMessages.length - 1];
            let ultimoMensajePreview = 'Sin mensajes';
            if (lastMessage) {
              if (lastMessage.type === 'file') {
                try {
                  const fileData = JSON.parse(lastMessage.content);
                  ultimoMensajePreview = `Archivo: ${fileData.fileName || 'archivo adjunto'}`;
                } catch {
                  ultimoMensajePreview = 'Archivo adjunto';
                }
              } else {
                ultimoMensajePreview = lastMessage.content?.substring(0, 100) || 'Sin mensajes';
              }
            }

            return {
              ...conv,
              mensajes: updatedMessages,
              ultimoMensaje: ultimoMensajePreview,
              ultimaHora: formatTime(newMessage.created_at),
              last_message_at: new Date(newMessage.created_at)
            };
          }
          return conv;
        });
      });
    } catch (err) {
      console.error('Error handling new message:', err);
      // Si hay error, recargar todo como fallback
      fetchConversations();
    }
  };

  return { conversations, loading, error, refetch: fetchConversations };
};

// Función auxiliar para formatear tiempo
const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes.toString().padStart(2, '0');
  return `${formattedHours}:${formattedMinutes} ${ampm}`;
};

