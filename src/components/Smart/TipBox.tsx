import React from 'react';
import { Lightbulb } from 'lucide-react';

type Props = {
  message: string;
};

export const TipBox: React.FC<Props> = ({ message }) => {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 items-start">
      <div className="text-blue-500 mt-0.5">
        <Lightbulb size={18} />
      </div>
      <p className="text-sm text-blue-800 leading-relaxed">{message}</p>
    </div>
  );
};
