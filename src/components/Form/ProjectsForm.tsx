import React from 'react';
import { Project } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

type Props = {
  data: Project[];
  update: (data: Project[]) => void;
};

export const ProjectsForm: React.FC<Props> = ({ data, update }) => {
  const addProject = () => {
    update([...data, { id: uuidv4(), name: '', description: '', link: '' }]);
  };

  const removeProject = (id: string) => {
    update(data.filter((proj) => proj.id !== id));
  };

  const handleChange = (id: string, field: keyof Project, value: any) => {
    update(
      data.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj))
    );
  };

  return (
    <div className="space-y-6">
      {data.map((proj) => (
        <div key={proj.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => removeProject(proj.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 mt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
              <input
                type="text"
                value={proj.name}
                onChange={(e) => handleChange(proj.id, 'name', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="E-commerce Platform"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
              <input
                type="url"
                value={proj.link}
                onChange={(e) => handleChange(proj.id, 'link', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={proj.description}
              onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
              rows={3}
              className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-white"
              placeholder="Built a full-stack e-commerce platform using React and Node.js..."
            />
          </div>
        </div>
      ))}

      <button
        onClick={addProject}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} />
        Add Project
      </button>
    </div>
  );
};
