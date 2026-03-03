import React from 'react';
import { Certification } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

type Props = {
  data: Certification[];
  update: (data: Certification[]) => void;
};

export const CertificationsForm: React.FC<Props> = ({ data, update }) => {
  const addCert = () => {
    update([...data, { id: uuidv4(), name: '', issuer: '', date: '' }]);
  };

  const removeCert = (id: string) => {
    update(data.filter((cert) => cert.id !== id));
  };

  const handleChange = (id: string, field: keyof Certification, value: any) => {
    update(
      data.map((cert) => (cert.id === id ? { ...cert, [field]: value } : cert))
    );
  };

  return (
    <div className="space-y-6">
      {data.map((cert) => (
        <div key={cert.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => removeCert(cert.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-4 mt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Certification Name</label>
              <input
                type="text"
                value={cert.name}
                onChange={(e) => handleChange(cert.id, 'name', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="AWS Certified Solutions Architect"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Issuer</label>
              <input
                type="text"
                value={cert.issuer}
                onChange={(e) => handleChange(cert.id, 'issuer', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                placeholder="Amazon Web Services"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="month"
                value={cert.date}
                onChange={(e) => handleChange(cert.id, 'date', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addCert}
        className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} />
        Add Certification
      </button>
    </div>
  );
};
