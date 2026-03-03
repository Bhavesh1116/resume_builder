import React, { useRef } from 'react';
import { useResume } from '../../store/useResume';
import { Download, Palette, Layout } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { motion, AnimatePresence } from 'motion/react';
import { ClassicTemplate } from './Templates/ClassicTemplate';
import { ModernTemplate } from './Templates/ModernTemplate';
import { MinimalTemplate } from './Templates/MinimalTemplate';
import { ExecutiveTemplate } from './Templates/ExecutiveTemplate';
import { CreativeTemplate } from './Templates/CreativeTemplate';

type Props = {
  resumeState: ReturnType<typeof useResume>;
};

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#9f1239', '#f97316', '#14b8a6', '#1f2937'];

export const PreviewPanel: React.FC<Props> = ({ resumeState }) => {
  const { data, updateSettings } = resumeState;
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!resumeRef.current) return;
    
    // Add a class for printing to handle any specific print styles
    resumeRef.current.classList.add('printing');
    
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.personalInfo.firstName || 'Resume'}_${data.personalInfo.lastName || ''}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      resumeRef.current.classList.remove('printing');
    }
  };

  const renderTemplate = () => {
    switch (data.settings.template) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'executive':
        return <ExecutiveTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'classic':
      default:
        return <ClassicTemplate data={data} />;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Layout size={16} className="text-gray-500" />
            <select
              value={data.settings.template}
              onChange={(e) => updateSettings({ template: e.target.value as any })}
              className="text-sm border-none bg-transparent font-medium text-gray-700 focus:ring-0 cursor-pointer"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="minimal">Minimal</option>
              <option value="executive">Executive</option>
              <option value="creative">Creative</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Palette size={16} className="text-gray-500" />
            <div className="flex gap-1">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateSettings({ color })}
                  className={`w-5 h-5 rounded-full border-2 ${data.settings.color === color ? 'border-gray-900 scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
        >
          <Download size={16} />
          Download PDF
        </button>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-gray-200">
        <div 
          className="bg-white shadow-xl w-full max-w-[210mm] min-h-[297mm] origin-top"
          style={{ 
            // A4 Aspect ratio container
            aspectRatio: '210/297',
            height: 'fit-content'
          }}
        >
          <div ref={resumeRef} className="w-full h-full bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={data.settings.template}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                {renderTemplate()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
