import React from 'react';
import { CustomSection, CustomItem } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

type Props = {
  data: CustomSection;
  update: (data: CustomSection) => void;
};

export const CustomSectionForm: React.FC<Props> = ({ data, update }) => {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    update({ ...data, title: e.target.value });
  };

  const addItem = () => {
    update({
      ...data,
      items: [
        ...data.items,
        { id: uuidv4(), title: '', subtitle: '', description: '' },
      ],
    });
  };

  const removeItem = (id: string) => {
    update({
      ...data,
      items: data.items.filter((item) => item.id !== id),
    });
  };

  const handleChange = (id: string, field: keyof CustomItem, value: string) => {
    update({
      ...data,
      items: data.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
        <input
          type="text"
          value={data.title}
          onChange={handleTitleChange}
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-semibold"
          placeholder="e.g. Publications, Volunteer Work"
        />
      </div>

      {data.items.map((item) => (
        <div key={item.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => removeItem(item.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 mt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={item.title}
                onChange={(e) => handleChange(item.id, 'title', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Item Title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle / Date</label>
              <input
                type="text"
                value={item.subtitle}
                onChange={(e) => handleChange(item.id, 'subtitle', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Optional subtitle"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={item.description}
              onChange={(e) => handleChange(item.id, 'description', e.target.value)}
              rows={3}
              className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-white"
              placeholder="Description..."
            />
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} />
        Add Item
      </button>
    </div>
  );
};
