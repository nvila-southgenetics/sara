# Sara - Panel de Monitoreo | SouthGenetics

Interfaz web de monitoreo en tiempo real para "Sara", asistente de ventas basada en IA de SouthGenetics.

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### Build para Producción

```bash
npm run build
```

### Preview de Build

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── ChatSidebar.jsx    # Barra lateral con lista de chats
│   ├── ChatItem.jsx       # Item individual de chat
│   ├── ChatWindow.jsx     # Ventana principal de conversación
│   └── MessageBubble.jsx  # Burbuja de mensaje individual
├── hooks/
│   └── useConversations.js # Hook para obtener conversaciones de Supabase
├── lib/
│   └── supabase.js        # Cliente de Supabase configurado
├── App.jsx                # Componente principal
├── main.jsx               # Punto de entrada
└── index.css              # Estilos globales con Tailwind
```

## 🎨 Características

- **Layout de Dos Columnas**: Sidebar (30%) y Panel Principal (70%)
- **Lista de Chats Activos**: Muestra todos los chats en curso con estado visual
- **Vista de Conversación**: Historial completo de mensajes con burbujas diferenciadas
- **Indicadores de Estado**: Visualización clara de chats activos vs en espera
- **Diseño Responsivo**: Interfaz moderna estilo WhatsApp Web/Slack
- **Integración con Supabase**: Datos reales desde la base de datos PostgreSQL
- **Actualizaciones en Tiempo Real**: Usa Supabase Realtime para actualizaciones automáticas

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **Lucide React** - Iconos modernos
- **Supabase** - Backend como servicio (PostgreSQL + Realtime)

## 📝 Notas

- Esta es una interfaz de **solo lectura** para supervisores
- Los datos provienen de Supabase (base de datos PostgreSQL)
- El input está deshabilitado para reforzar que es una vista de monitoreo
- Las actualizaciones se reciben en tiempo real mediante Supabase Realtime
- Las credenciales de Supabase están configuradas en `src/lib/supabase.js`

