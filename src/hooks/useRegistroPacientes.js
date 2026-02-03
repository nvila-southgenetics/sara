import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useRegistroPacientes = () => {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRegistros();

    // Suscribirse a cambios en tiempo real
    const subscription = supabase
      .channel('registro_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'registro'
        },
        () => {
          fetchRegistros();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchRegistros = async () => {
    try {
      setLoading(true);
      setError(null);

      // Primero intentar obtener solo los datos básicos de registro
      const { data, error: fetchError } = await supabase
        .from('registro')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        console.error('Error al obtener registros:', fetchError);
        throw fetchError;
      }

      console.log('Registros obtenidos:', data?.length || 0, data);

      // Si hay datos, intentar obtener las relaciones por separado si es necesario
      if (data && data.length > 0) {
        // Obtener información de clientes si hay client_id
        const clientIds = data
          .map(r => r.client_id)
          .filter(Boolean);
        
        let clientsData = {};
        if (clientIds.length > 0) {
          const { data: clients, error: clientsError } = await supabase
            .from('clients')
            .select('id, full_name, organization_name, email, phone_number')
            .in('id', [...new Set(clientIds)]);
          
          if (!clientsError && clients) {
            clients.forEach(client => {
              clientsData[client.id] = client;
            });
          }
        }

        // Obtener información de conversaciones si hay conversation_id
        const conversationIds = data
          .map(r => r.conversation_id)
          .filter(Boolean);
        
        let conversationsData = {};
        if (conversationIds.length > 0) {
          const { data: conversations, error: conversationsError } = await supabase
            .from('conversations')
            .select('id, status, created_at')
            .in('id', [...new Set(conversationIds)]);
          
          if (!conversationsError && conversations) {
            conversations.forEach(conv => {
              conversationsData[conv.id] = conv;
            });
          }
        }

        // Combinar los datos
        const registrosConRelaciones = data.map(registro => ({
          ...registro,
          clients: registro.client_id ? clientsData[registro.client_id] : null,
          conversations: registro.conversation_id ? conversationsData[registro.conversation_id] : null
        }));

        setRegistros(registrosConRelaciones);
      } else {
        setRegistros([]);
      }
    } catch (err) {
      console.error('Error al obtener registros:', err);
      setError(err.message || 'Error desconocido al cargar registros');
      setRegistros([]);
    } finally {
      setLoading(false);
    }
  };

  const updateRegistro = async (id, updates) => {
    try {
      const { data, error: updateError } = await supabase
        .from('registro')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;

      // Actualizar el estado local
      setRegistros(prev => prev.map(r => r.id === id ? { ...r, ...data } : r));
      
      return data;
    } catch (err) {
      console.error('Error al actualizar registro:', err);
      throw err;
    }
  };

  const deleteRegistro = async (id) => {
    try {
      const { error: deleteError } = await supabase
        .from('registro')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      // Actualizar el estado local
      setRegistros(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      console.error('Error al eliminar registro:', err);
      throw err;
    }
  };

  return { 
    registros, 
    loading, 
    error, 
    refetch: fetchRegistros,
    updateRegistro,
    deleteRegistro
  };
};
