import React, { useState, useEffect } from 'react';
import ChatSidebar from './components/ChatSidebar';
import ChatWindow from './components/ChatWindow';
import PatientsDashboard from './components/PatientsDashboard';
import TabNavigation from './components/TabNavigation';
import { useConversations } from './hooks/useConversations';
import { Loader2 } from 'lucide-react';

function App() {
  const { conversations, loading, error } = useConversations();
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [activeTab, setActiveTab] = useState('chats');

  // Seleccionar el primer chat cuando se cargan las conversaciones
  useEffect(() => {
    if (conversations.length > 0 && !selectedChatId && activeTab === 'chats') {
      setSelectedChatId(conversations[0].id);
    }
  }, [conversations, selectedChatId, activeTab]);

  const selectedChat = conversations.find(chat => chat.id === selectedChatId);

  // Navegar a una conversación desde el dashboard
  const handleNavigateToConversation = (conversationId) => {
    setActiveTab('chats');
    setSelectedChatId(conversationId);
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-off-black">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-green-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-300">Cargando conversaciones...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-off-black">
        <div className="text-center">
          <p className="text-red-400 mb-2">Error al cargar las conversaciones</p>
          <p className="text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-off-black" style={{ backgroundColor: '#000000' }}>
      {/* Navegación de pestañas */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Contenido según la pestaña activa */}
      {activeTab === 'chats' ? (
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar - 30% */}
          <div className="w-[30%] min-w-[320px] flex-shrink-0">
            <ChatSidebar
              chats={conversations}
              selectedChatId={selectedChatId}
              onSelectChat={setSelectedChatId}
            />
          </div>

          {/* Panel Principal - 70% */}
          <div className="flex-1 min-w-0">
            <ChatWindow 
              chat={selectedChat} 
              onIntervene={() => {
                // Aquí se puede implementar la lógica de intervención
                console.log('Intervenir chat:', selectedChat?.id);
                alert('Función de intervención - Por implementar');
              }}
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-hidden">
          <PatientsDashboard onNavigateToConversation={handleNavigateToConversation} />
        </div>
      )}
    </div>
  );
}

export default App;

