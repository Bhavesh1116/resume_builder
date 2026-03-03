import React, { useState } from 'react';
import { useResume } from '../../store/useResume';
import { PersonalInfoForm } from './PersonalInfoForm';
import { SummaryForm } from './SummaryForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';
import { LanguagesForm } from './LanguagesForm';
import { HobbiesForm } from './HobbiesForm';
import { AchievementsForm } from './AchievementsForm';
import { CustomSectionForm } from './CustomSectionForm';
import { ReorderSections } from './ReorderSections';
import { ChevronDown, ChevronUp, User, FileText, Briefcase, GraduationCap, Wrench, FolderGit2, Award, Languages, Heart, Trophy, PlusCircle, ListOrdered, FileUp, Trash2 } from 'lucide-react';
import { CompletenessBar } from '../Smart/CompletenessBar';

type FormSidebarProps = {
  resumeState: ReturnType<typeof useResume>;
};

type SectionId = 'personalInfo' | 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages' | 'hobbies' | 'achievements' | 'custom' | 'reorder';

export const FormSidebar: React.FC<FormSidebarProps> = ({ resumeState }) => {
  const [openSection, setOpenSection] = useState<SectionId | null>('personalInfo');

  const toggleSection = (section: SectionId) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleLoadExample = () => {
    if (window.confirm('This will overwrite your current resume. Are you sure?')) {
      resumeState.loadExampleData();
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      resumeState.resetData();
    }
  };

  const sections = [
    { id: 'personalInfo', title: 'Personal Info', icon: <User size={18} />, component: <PersonalInfoForm data={resumeState.data.personalInfo} update={resumeState.updatePersonalInfo} /> },
    { id: 'summary', title: 'Professional Summary', icon: <FileText size={18} />, component: <SummaryForm data={resumeState.data.summary} update={resumeState.updateSummary} /> },
    { id: 'experience', title: 'Work Experience', icon: <Briefcase size={18} />, component: <ExperienceForm data={resumeState.data.experience} update={resumeState.updateExperience} /> },
    { id: 'education', title: 'Education', icon: <GraduationCap size={18} />, component: <EducationForm data={resumeState.data.education} update={resumeState.updateEducation} /> },
    { id: 'skills', title: 'Skills', icon: <Wrench size={18} />, component: <SkillsForm data={resumeState.data.skills} update={resumeState.updateSkills} /> },
    { id: 'projects', title: 'Projects', icon: <FolderGit2 size={18} />, component: <ProjectsForm data={resumeState.data.projects} update={resumeState.updateProjects} /> },
    { id: 'certifications', title: 'Certifications', icon: <Award size={18} />, component: <CertificationsForm data={resumeState.data.certifications} update={resumeState.updateCertifications} /> },
    { id: 'languages', title: 'Languages', icon: <Languages size={18} />, component: <LanguagesForm data={resumeState.data.languages} update={resumeState.updateLanguages} /> },
    { id: 'hobbies', title: 'Hobbies', icon: <Heart size={18} />, component: <HobbiesForm data={resumeState.data.hobbies} update={resumeState.updateHobbies} /> },
    { id: 'achievements', title: 'Achievements', icon: <Trophy size={18} />, component: <AchievementsForm data={resumeState.data.achievements} update={resumeState.updateAchievements} /> },
    { id: 'custom', title: 'Custom Section', icon: <PlusCircle size={18} />, component: <CustomSectionForm data={resumeState.data.customSection} update={resumeState.updateCustomSection} /> },
    { id: 'reorder', title: 'Reorder Sections', icon: <ListOrdered size={18} />, component: <ReorderSections resumeState={resumeState} /> },
  ] as const;

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 border-b sticky top-0 bg-white z-10">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Smart Resume Builder</h1>
          <div className="flex gap-2">
            <button
              onClick={handleLoadExample}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Load Example Data"
            >
              <FileUp size={18} />
            </button>
            <button
              onClick={handleClearAll}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Clear All Data"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-4">Fill in your details below. Changes are saved automatically.</p>
        <CompletenessBar data={resumeState.data} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sections.map((section) => (
          <div key={section.id} className="border rounded-xl bg-white shadow-sm overflow-hidden transition-all duration-200">
            <button
              onClick={() => toggleSection(section.id as SectionId)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3 text-gray-800 font-medium">
                <span className="text-blue-600">{section.icon}</span>
                {section.title}
              </div>
              {openSection === section.id ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
            </button>
            
            {openSection === section.id && (
              <div className="p-5 border-t animate-in slide-in-from-top-2 duration-200">
                {section.component}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
