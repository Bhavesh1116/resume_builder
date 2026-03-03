import React from 'react';
import { ResumeData } from '../../../types';

export const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, hobbies, achievements, customSection, settings } = data;
  const color = settings.color;

  return (
    <div className="flex h-full min-h-[297mm] font-sans text-gray-800 text-[10pt]">
      {/* Sidebar */}
      <div className="w-1/3 text-white p-6" style={{ backgroundColor: color }}>
        {personalInfo.photo && (
          <div className="flex justify-center mb-6">
            <img 
              src={personalInfo.photo} 
              alt="Profile" 
              className="w-32 h-32 rounded-full object-cover border-4 border-white/20 shadow-lg"
            />
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-wider mb-4 border-b border-white/30 pb-2">Contact</h2>
          <div className="space-y-2 text-sm text-white/90">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
            {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
            {personalInfo.github && <div>{personalInfo.github}</div>}
            {personalInfo.website && <div>{personalInfo.website}</div>}
          </div>
        </div>

        {skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold uppercase tracking-wider mb-4 border-b border-white/30 pb-2">Skills</h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                    <span className="text-white/70 text-xs">{skill.level}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-1.5">
                    <div 
                      className="bg-white h-1.5 rounded-full" 
                      style={{ 
                        width: skill.level === 'Expert' ? '100%' : skill.level === 'Intermediate' ? '66%' : '33%' 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {languages.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold uppercase tracking-wider mb-4 border-b border-white/30 pb-2">Languages</h2>
            <div className="space-y-2 text-sm">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between">
                  <span>{lang.name}</span>
                  <span className="text-white/70">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8 bg-white">
        <div className="mb-8">
          <h1 className="text-4xl font-bold uppercase tracking-tight text-gray-900 mb-2">
            {personalInfo.firstName} <span style={{ color }}>{personalInfo.lastName}</span>
          </h1>
          {personalInfo.jobTitle && (
            <h2 className="text-xl font-medium text-gray-500 uppercase tracking-widest">{personalInfo.jobTitle}</h2>
          )}
        </div>

        {summary && (
          <div className="mb-6">
            <p className="text-gray-600 leading-relaxed">{summary}</p>
          </div>
        )}

        {settings.sectionOrder.map((sectionId) => {
          switch (sectionId) {
            case 'experience':
              return experience.length > 0 && (
                <div key="experience" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Experience
                  </h2>
                  <div className="space-y-5">
                    {experience.map((exp) => (
                      <div key={exp.id} className="relative pl-4 border-l-2 border-gray-200">
                        <div className="absolute w-3 h-3 rounded-full -left-[7px] top-1.5" style={{ backgroundColor: color }}></div>
                        <h3 className="font-bold text-gray-900 text-lg">{exp.position}</h3>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-gray-700">{exp.company}</span>
                          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">
                            {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm whitespace-pre-line">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            case 'education':
              return education.length > 0 && (
                <div key="education" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Education
                  </h2>
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <h3 className="font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-gray-700">{edu.institution}</span>
                          <span className="text-xs text-gray-500">
                            {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                          </span>
                        </div>
                        {edu.score && <p className="text-sm text-gray-600">GPA/Score: {edu.score}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              );
            case 'projects':
              return projects.length > 0 && (
                <div key="projects" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-bold text-gray-900">{proj.name}</h3>
                          {proj.link && <span className="text-xs text-blue-500">{proj.link}</span>}
                        </div>
                        <p className="text-sm text-gray-600 whitespace-pre-line">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            case 'certifications':
              return certifications.length > 0 && (
                <div key="certifications" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Certifications
                  </h2>
                  <div className="space-y-3">
                    {certifications.map((cert) => (
                      <div key={cert.id}>
                        <h3 className="font-bold text-gray-900">{cert.name}</h3>
                        <div className="text-sm text-gray-600">{cert.issuer} {cert.date && `• ${cert.date}`}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            case 'achievements':
              return achievements && (
                <div key="achievements" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Achievements
                  </h2>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{achievements}</p>
                </div>
              );
            case 'hobbies':
              return hobbies && (
                <div key="hobbies" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    Hobbies
                  </h2>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{hobbies}</p>
                </div>
              );
            case 'custom':
              return customSection.items.length > 0 && (
                <div key="custom" className="mb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color }}>
                    <span className="w-6 h-px bg-current"></span>
                    {customSection.title}
                  </h2>
                  <div className="space-y-4">
                    {customSection.items.map((item) => (
                      <div key={item.id}>
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-bold text-gray-900">{item.title}</h3>
                          {item.subtitle && <span className="text-xs text-gray-500">{item.subtitle}</span>}
                        </div>
                        <p className="text-sm text-gray-600 whitespace-pre-line">{item.description}</p>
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
    </div>
  );
};
