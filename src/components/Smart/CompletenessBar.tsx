import React from 'react';
import { ResumeData } from '../../types';

type Props = {
  data: ResumeData;
};

export const CompletenessBar: React.FC<Props> = ({ data }) => {
  const calculateCompleteness = () => {
    let score = 0;
    let total = 0;

    const check = (condition: boolean, weight: number = 1) => {
      total += weight;
      if (condition) score += weight;
    };

    // Personal Info
    check(!!data.personalInfo.firstName && !!data.personalInfo.lastName, 2);
    check(!!data.personalInfo.email, 1);
    check(!!data.personalInfo.phone, 1);
    check(!!data.personalInfo.jobTitle, 1);

    // Summary
    check(data.summary.trim().length > 20, 2);

    // Experience
    check(data.experience.length > 0, 3);

    // Education
    check(data.education.length > 0, 2);

    // Skills
    check(data.skills.length > 2, 2);

    return Math.round((score / total) * 100);
  };

  const percentage = calculateCompleteness();

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-medium text-gray-600">Profile Completeness</span>
        <span className="text-xs font-bold text-blue-600">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};
