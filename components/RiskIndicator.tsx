
import React from 'react';
import type { RiskInfo } from '../types';

export const RiskIndicator: React.FC<RiskInfo> = ({ level, score, color }) => {
  return (
    <div className="flex items-center space-x-4 p-4 border rounded-lg bg-gray-50">
      <span className={`px-4 py-2 text-white font-bold rounded-md ${color} text-lg`}>
        {level}
      </span>
      <div className="text-gray-700">
        <p className="font-semibold">Score de Risco:</p>
        <p className="text-2xl font-bold">{score > 0 ? score : '--'}</p>
      </div>
    </div>
  );
};
