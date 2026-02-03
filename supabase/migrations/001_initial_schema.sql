-- ============================================
-- SCHEMA INICIAL PARA PROYECTO SARA
-- Asistente de Ventas de SouthGenetics
-- ============================================

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

-- Enum para el estado de las conversaciones
CREATE TYPE conversation_status AS ENUM ('active', 'closed', 'intervention_needed');

-- Enum para el tipo de remitente de mensajes
CREATE TYPE sender_type AS ENUM ('ai', 'user');

-- ============================================
-- TABLA: clients (Clientes)
-- ============================================

CREATE TABLE IF NOT EXISTS public.clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    organization_name VARCHAR(255),
    email VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para clients
CREATE INDEX idx_clients_email ON public.clients(email);
CREATE INDEX idx_clients_created_at ON public.clients(created_at);

-- ============================================
-- TABLA: conversations (Conversaciones/Chats)
-- ============================================

CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
    status conversation_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para conversations
CREATE INDEX idx_conversations_client_id ON public.conversations(client_id);
CREATE INDEX idx_conversations_status ON public.conversations(status);
CREATE INDEX idx_conversations_last_message_at ON public.conversations(last_message_at DESC);
CREATE INDEX idx_conversations_created_at ON public.conversations(created_at);

-- ============================================
-- TABLA: messages (Mensajes)
-- ============================================

CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    sender_type sender_type NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para messages
CREATE INDEX idx_messages_conversation_id ON public.messages(conversation_id);
CREATE INDEX idx_messages_created_at ON public.messages(created_at);
CREATE INDEX idx_messages_sender_type ON public.messages(sender_type);
CREATE INDEX idx_messages_is_read ON public.messages(is_read);

-- ============================================
-- FUNCIÓN: Actualizar last_message_at automáticamente
-- ============================================

CREATE OR REPLACE FUNCTION update_conversation_last_message()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.conversations
    SET last_message_at = NEW.created_at,
        updated_at = NOW()
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar last_message_at cuando se inserta un mensaje
CREATE TRIGGER trigger_update_conversation_last_message
    AFTER INSERT ON public.messages
    FOR EACH ROW
    EXECUTE FUNCTION update_conversation_last_message();

-- ============================================
-- FUNCIÓN: Actualizar updated_at automáticamente
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
CREATE TRIGGER trigger_update_clients_updated_at
    BEFORE UPDATE ON public.clients
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_conversations_updated_at
    BEFORE UPDATE ON public.conversations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Políticas temporales para desarrollo (acceso público)
-- NOTA: Estas políticas deben restringirse en producción

-- Políticas para clients
CREATE POLICY "Permitir SELECT en clients para desarrollo"
    ON public.clients FOR SELECT
    USING (true);

CREATE POLICY "Permitir INSERT en clients para desarrollo"
    ON public.clients FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Permitir UPDATE en clients para desarrollo"
    ON public.clients FOR UPDATE
    USING (true);

-- Políticas para conversations
CREATE POLICY "Permitir SELECT en conversations para desarrollo"
    ON public.conversations FOR SELECT
    USING (true);

CREATE POLICY "Permitir INSERT en conversations para desarrollo"
    ON public.conversations FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Permitir UPDATE en conversations para desarrollo"
    ON public.conversations FOR UPDATE
    USING (true);

-- Políticas para messages
CREATE POLICY "Permitir SELECT en messages para desarrollo"
    ON public.messages FOR SELECT
    USING (true);

CREATE POLICY "Permitir INSERT en messages para desarrollo"
    ON public.messages FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Permitir UPDATE en messages para desarrollo"
    ON public.messages FOR UPDATE
    USING (true);

-- ============================================
-- REALTIME (Supabase Realtime)
-- ============================================

-- Habilitar Realtime en la tabla messages para actualizaciones en vivo
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;

-- Habilitar Realtime en conversations para cambios de estado
ALTER PUBLICATION supabase_realtime ADD TABLE public.conversations;

-- ============================================
-- COMENTARIOS EN TABLAS Y COLUMNAS
-- ============================================

COMMENT ON TABLE public.clients IS 'Tabla de clientes potenciales de SouthGenetics';
COMMENT ON TABLE public.conversations IS 'Tabla de conversaciones/chats entre clientes y Sara (IA)';
COMMENT ON TABLE public.messages IS 'Tabla de mensajes individuales dentro de las conversaciones';

COMMENT ON COLUMN public.conversations.status IS 'Estado de la conversación: active, closed, intervention_needed';
COMMENT ON COLUMN public.conversations.last_message_at IS 'Timestamp del último mensaje para ordenar chats';
COMMENT ON COLUMN public.messages.sender_type IS 'Tipo de remitente: ai (Sara) o user (cliente)';
COMMENT ON COLUMN public.messages.is_read IS 'Indica si el mensaje ha sido leído por el supervisor';


