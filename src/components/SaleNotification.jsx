import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const SaleNotification = ({ timestamp }) => {
  return (
    <div className="flex justify-center my-3">
      <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-green-900/30 border border-green-700/50 rounded-full">
        <CheckCircle2 className="w-3 h-3 text-green-400" />
        <span className="text-xs font-medium text-green-300">
          Venta registrada
        </span>
        {timestamp && (
          <span className="text-[10px] text-green-400/70 ml-1">
            {timestamp}
          </span>
        )}
      </div>
    </div>
  );
};

export default SaleNotification;


