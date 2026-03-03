import React from 'react';
import { Language } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

type Props = {
  data: Language[];
  update: (data: Language[]) => void;
};

export const LanguagesForm: React.FC<Props> = ({ data, update }) => {
  const addLang = () => {
    update([...data, { id: uuidv4(), name: '', proficiency: 'Native' }]);
  };

  const removeLang = (id: string) => {
    update(data.filter((lang) => lang.id !== id));
  };

  const handleChange = (id: string, field: keyof Language, value: any) => {
    update(
      data.map((lang) => (lang.id === id ? { ...lang, [field]: value } : lang))
    );
  };

  return (
    <div className="space-y-4">
      {data.map((lang) => (
        <div key={lang.id} className="flex gap-3 items-center">
          <input
            type="text"
            value={lang.name}
            onChange={(e) => handleChange(lang.id, 'name', e.target.value)}
            className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="e.g. English"
          />
          <select
            value={lang.proficiency}
            onChange={(e) => handleChange(lang.id, 'proficiency', e.target.value)}
            className="w-40 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
          >
            <option value="Native">Native</option>
            <option value="Fluent">Fluent</option>
            <option value="Proficient">Proficient</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Basic">Basic</option>
          </select>
          <button
            onClick={() => removeLang(lang.id)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-md hover:bg-red-50"
            title="Remove"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={addLang}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium mt-4"
      >
        <Plus size={18} />
        Add Language
      </button>
    </div>
  );
};
