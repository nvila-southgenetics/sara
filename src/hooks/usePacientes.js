import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const usePacientes = () => {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPacientes();

    // Suscribirse a cambios en tiempo real
    const subscription = supabase
      .channel('pacientes_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'Pacientes'
        },
        (payload) => {
          console.log('Cambio en Pacientes:', payload);
          fetchPacientes();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchPacientes = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener pacientes con información del cliente
      const { data, error: fetchError } = await supabase
        .from('Pacientes')
        .select(`
          *,
          clients (
            id,
            full_name,
            organization_name,
            email
          )
        `)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setPacientes(data || []);
    } catch (err) {
      console.error('Error al obtener pacientes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { pacientes, loading, error, refetch: fetchPacientes };
};





