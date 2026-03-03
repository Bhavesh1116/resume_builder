import { useState, useEffect } from 'react';
import { ResumeData, INITIAL_DATA } from '../types';
import { EXAMPLE_DATA } from './exampleData';

const STORAGE_KEY = 'smart_resume_builder_data';

export const useResume = () => {
  const [data, setData] = useState<ResumeData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load resume data from local storage', e);
    }
    return INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updatePersonalInfo = (updates: Partial<ResumeData['personalInfo']>) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...updates },
    }));
  };

  const updateSummary = (summary: string) => {
    setData((prev) => ({ ...prev, summary }));
  };

  const updateExperience = (experience: ResumeData['experience']) => {
    setData((prev) => ({ ...prev, experience }));
  };

  const updateEducation = (education: ResumeData['education']) => {
    setData((prev) => ({ ...prev, education }));
  };

  const updateSkills = (skills: ResumeData['skills']) => {
    setData((prev) => ({ ...prev, skills }));
  };

  const updateProjects = (projects: ResumeData['projects']) => {
    setData((prev) => ({ ...prev, projects }));
  };

  const updateCertifications = (certifications: ResumeData['certifications']) => {
    setData((prev) => ({ ...prev, certifications }));
  };

  const updateLanguages = (languages: ResumeData['languages']) => {
    setData((prev) => ({ ...prev, languages }));
  };

  const updateHobbies = (hobbies: string) => {
    setData((prev) => ({ ...prev, hobbies }));
  };

  const updateAchievements = (achievements: string) => {
    setData((prev) => ({ ...prev, achievements }));
  };

  const updateCustomSection = (customSection: ResumeData['customSection']) => {
    setData((prev) => ({ ...prev, customSection }));
  };

  const updateSettings = (updates: Partial<ResumeData['settings']>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  };

  const loadExampleData = () => {
    setData(EXAMPLE_DATA);
  };

  const resetData = () => {
    setData(INITIAL_DATA);
  };

  return {
    data,
    updatePersonalInfo,
    updateSummary,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    updateCertifications,
    updateLanguages,
    updateHobbies,
    updateAchievements,
    updateCustomSection,
    updateSettings,
    loadExampleData,
    resetData,
  };
};
