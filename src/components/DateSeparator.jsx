import React from 'react';

const DateSeparator = ({ date }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Resetear horas para comparar solo fechas
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

    if (dateOnly.getTime() === todayOnly.getTime()) {
      return 'Hoy';
    } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
      return 'Ayer';
    } else {
      return date.toLocaleDateString('es-ES', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
      });
    }
  };

  return (
    <div className="flex items-center justify-center my-3">
      <div className="flex items-center gap-2 w-full max-w-md">
        <div className="flex-1 h-px bg-gray-800/50"></div>
        <span className="text-[10px] font-medium text-gray-500 px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(31, 41, 55, 0.3)' }}>
          {formatDate(date)}
        </span>
        <div className="flex-1 h-px bg-gray-800/50"></div>
      </div>
    </div>
  );
};

export default DateSeparator;

