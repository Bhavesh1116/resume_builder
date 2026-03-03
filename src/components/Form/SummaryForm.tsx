import React from 'react';
import { TipBox } from '../Smart/TipBox';

type Props = {
  data: string;
  update: (data: string) => void;
};

export const SummaryForm: React.FC<Props> = ({ data, update }) => {
  const wordCount = data.trim() === '' ? 0 : data.trim().split(/\s+/).length;
  const isIdeal = wordCount >= 50 && wordCount <= 100;

  return (
    <div className="space-y-4">
      <TipBox message="A strong summary highlights your top achievements and what you bring to the table. Keep it between 50-100 words." />
      
      <div>
        <div className="flex justify-between items-end mb-1">
          <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
          <span className={`text-xs ${isIdeal ? 'text-green-600' : 'text-gray-500'}`}>
            {wordCount} words {isIdeal && '(Ideal)'}
          </span>
        </div>
        <textarea
          value={data}
          onChange={(e) => update(e.target.value)}
          rows={6}
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
          placeholder="Experienced software engineer with 5+ years of expertise in building scalable web applications..."
        />
      </div>
    </div>
  );
};
