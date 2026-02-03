import React from 'react';
import { MessageSquare, Users } from 'lucide-react';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'chats',
      label: 'Conversaciones',
      icon: MessageSquare
    },
    {
      id: 'pacientes',
      label: 'Pacientes',
      icon: Users
    }
  ];

  return (
    <div className="flex gap-2 p-2 bg-gray-900 border-b border-gray-800">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all
              ${isActive
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
              }
            `}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default TabNavigation;





