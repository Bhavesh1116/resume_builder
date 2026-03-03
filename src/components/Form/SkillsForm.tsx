import React from 'react';
import { Skill, Level } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

type Props = {
  data: Skill[];
  update: (data: Skill[]) => void;
};

export const SkillsForm: React.FC<Props> = ({ data, update }) => {
  const addSkill = () => {
    update([...data, { id: uuidv4(), name: '', level: 'Intermediate' }]);
  };

  const removeSkill = (id: string) => {
    update(data.filter((skill) => skill.id !== id));
  };

  const handleChange = (id: string, field: keyof Skill, value: any) => {
    update(
      data.map((skill) => (skill.id === id ? { ...skill, [field]: value } : skill))
    );
  };

  return (
    <div className="space-y-4">
      {data.map((skill) => (
        <div key={skill.id} className="flex gap-3 items-center">
          <input
            type="text"
            value={skill.name}
            onChange={(e) => handleChange(skill.id, 'name', e.target.value)}
            className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="e.g. React.js"
          />
          <select
            value={skill.level}
            onChange={(e) => handleChange(skill.id, 'level', e.target.value as Level)}
            className="w-36 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Expert">Expert</option>
          </select>
          <button
            onClick={() => removeSkill(skill.id)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-md hover:bg-red-50"
            title="Remove"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={addSkill}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium mt-4"
      >
        <Plus size={18} />
        Add Skill
      </button>
    </div>
  );
};
