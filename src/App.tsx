import React, { useState } from 'react';
import { useResume } from './store/useResume';
import { FormSidebar } from './components/Form/FormSidebar';
import { PreviewPanel } from './components/Preview/PreviewPanel';
import { FileText, LayoutTemplate } from 'lucide-react';

export default function App() {
  const resumeState = useResume();
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Tabs */}
      <div className="md:hidden flex border-b bg-white sticky top-0 z-50">
        <button
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 font-medium ${
            activeTab === 'form' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'
          }`}
        >
          <FileText size={18} />
          Edit Details
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 font-medium ${
            activeTab === 'preview' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'
          }`}
        >
          <LayoutTemplate size={18} />
          Live Preview
        </button>
      </div>

      {/* Form Sidebar */}
      <div
        className={`${
          activeTab === 'form' ? 'block' : 'hidden'
        } md:block w-full md:w-[450px] lg:w-[500px] flex-shrink-0 border-r bg-white h-[calc(100vh-50px)] md:h-screen overflow-y-auto`}
      >
        <FormSidebar resumeState={resumeState} />
      </div>

      {/* Preview Panel */}
      <div
        className={`${
          activeTab === 'preview' ? 'block' : 'hidden'
        } md:block flex-1 bg-gray-100 h-[calc(100vh-50px)] md:h-screen overflow-y-auto relative`}
      >
        <PreviewPanel resumeState={resumeState} />
      </div>
    </div>
  );
}
