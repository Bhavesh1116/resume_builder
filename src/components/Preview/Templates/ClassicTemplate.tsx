import React from 'react';
import { ResumeData } from '../../../types';

export const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, hobbies, achievements, customSection, settings } = data;
  const color = settings.color;

  return (
    <div className="p-8 font-serif text-gray-900 leading-relaxed text-[11pt]">
      {/* Header */}
      <div className="text-center mb-6 border-b-2 pb-4" style={{ borderColor: color }}>
        <h1 className="text-3xl font-bold uppercase tracking-wider mb-1" style={{ color }}>
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        {personalInfo.jobTitle && <p className="text-lg font-medium mb-2">{personalInfo.jobTitle}</p>}
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
          {personalInfo.website && <span>• {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Professional Summary</h2>
          <p className="text-justify">{summary}</p>
        </div>
      )}

      {/* Dynamic Sections */}
      {settings.sectionOrder.map((sectionId) => {
        switch (sectionId) {
          case 'experience':
            return experience.length > 0 && (
              <div key="experience" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-3" style={{ borderColor: color, color }}>Professional Experience</h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-base">{exp.position}</h3>
                        <span className="text-sm font-medium italic">
                          {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      <div className="font-medium italic mb-1">{exp.company}</div>
                      <p className="text-sm whitespace-pre-line">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'education':
            return education.length > 0 && (
              <div key="education" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-3" style={{ borderColor: color, color }}>Education</h2>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold">{edu.institution}</h3>
                        <span className="text-sm font-medium italic">
                          {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>{edu.degree} in {edu.field}</span>
                        {edu.score && <span className="italic">GPA/Score: {edu.score}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'skills':
            return skills.length > 0 && (
              <div key="skills" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Skills</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {skills.map((skill) => (
                    <div key={skill.id} className="flex items-center gap-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-xs text-gray-500">({skill.level})</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'projects':
            return projects.length > 0 && (
              <div key="projects" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-3" style={{ borderColor: color, color }}>Projects</h2>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold">{proj.name}</h3>
                        {proj.link && <span className="text-sm text-blue-600">{proj.link}</span>}
                      </div>
                      <p className="text-sm whitespace-pre-line">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'certifications':
            return certifications.length > 0 && (
              <div key="certifications" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Certifications</h2>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-medium">{cert.name}</span> — {cert.issuer} {cert.date && `(${cert.date})`}
                    </li>
                  ))}
                </ul>
              </div>
            );
          case 'languages':
            return languages.length > 0 && (
              <div key="languages" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Languages</h2>
                <div className="flex flex-wrap gap-4 text-sm">
                  {languages.map((lang) => (
                    <div key={lang.id}>
                      <span className="font-medium">{lang.name}</span>: {lang.proficiency}
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'achievements':
            return achievements && (
              <div key="achievements" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Achievements</h2>
                <p className="text-sm whitespace-pre-line">{achievements}</p>
              </div>
            );
          case 'hobbies':
            return hobbies && (
              <div key="hobbies" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-2" style={{ borderColor: color, color }}>Hobbies</h2>
                <p className="text-sm whitespace-pre-line">{hobbies}</p>
              </div>
            );
          case 'custom':
            return customSection.items.length > 0 && (
              <div key="custom" className="mb-5">
                <h2 className="text-lg font-bold uppercase border-b mb-3" style={{ borderColor: color, color }}>{customSection.title}</h2>
                <div className="space-y-3">
                  {customSection.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold">{item.title}</h3>
                        {item.subtitle && <span className="text-sm font-medium italic">{item.subtitle}</span>}
                      </div>
                      <p className="text-sm whitespace-pre-line">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};
