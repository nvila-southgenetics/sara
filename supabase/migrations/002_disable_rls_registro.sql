-- ============================================
-- DESACTIVAR RLS EN TABLA REGISTRO
-- ============================================

-- Desactivar Row Level Security en la tabla registro
ALTER TABLE public.registro DISABLE ROW LEVEL SECURITY;

-- Si existen políticas previas, eliminarlas (opcional, por si acaso)
DROP POLICY IF EXISTS "Permitir SELECT en registro para desarrollo" ON public.registro;
DROP POLICY IF EXISTS "Permitir INSERT en registro para desarrollo" ON public.registro;
DROP POLICY IF EXISTS "Permitir UPDATE en registro para desarrollo" ON public.registro;
DROP POLICY IF EXISTS "Permitir DELETE en registro para desarrollo" ON public.registro;
