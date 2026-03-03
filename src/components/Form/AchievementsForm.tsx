import React from 'react';

type Props = {
  data: string;
  update: (data: string) => void;
};

export const AchievementsForm: React.FC<Props> = ({ data, update }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Achievements & Awards</label>
        <textarea
          value={data}
          onChange={(e) => update(e.target.value)}
          rows={4}
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
          placeholder="• Best Employee of the Year 2023&#10;• Hackathon Winner..."
        />
      </div>
    </div>
  );
};
