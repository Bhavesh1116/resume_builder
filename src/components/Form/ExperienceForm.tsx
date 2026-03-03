import React from 'react';
import { Experience } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { TipBox } from '../Smart/TipBox';

type Props = {
  data: Experience[];
  update: (data: Experience[]) => void;
};

export const ExperienceForm: React.FC<Props> = ({ data, update }) => {
  const addExperience = () => {
    update([
      ...data,
      {
        id: uuidv4(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ]);
  };

  const removeExperience = (id: string) => {
    update(data.filter((exp) => exp.id !== id));
  };

  const handleChange = (id: string, field: keyof Experience, value: any) => {
    update(
      data.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  return (
    <div className="space-y-6">
      <TipBox message="Use strong action verbs like 'Led', 'Managed', 'Built', 'Optimized', 'Increased'. Quantify your achievements with numbers." />

      {data.map((exp, index) => (
        <div key={exp.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => removeExperience(exp.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 mt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Google"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => handleChange(exp.id, 'position', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Senior Software Engineer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                disabled={exp.current}
                className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white ${exp.current ? 'opacity-50 cursor-not-allowed' : ''}`}
              />
            </div>
          </div>

          <div className="mb-4 flex items-center gap-2">
            <input
              type="checkbox"
              id={`current-${exp.id}`}
              checked={exp.current}
              onChange={(e) => handleChange(exp.id, 'current', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor={`current-${exp.id}`} className="text-sm text-gray-700 cursor-pointer">
              I currently work here
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={exp.description}
              onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
              rows={4}
              className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-white"
              placeholder="• Led a team of 5 engineers to build a new microservice architecture...&#10;• Increased system performance by 30%..."
            />
          </div>
        </div>
      ))}

      <button
        onClick={addExperience}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} />
        Add Experience
      </button>
    </div>
  );
};
