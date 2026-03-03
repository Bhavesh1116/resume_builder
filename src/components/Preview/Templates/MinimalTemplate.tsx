import React from 'react';
import { ResumeData } from '../../../types';

export const MinimalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, hobbies, achievements, customSection, settings } = data;
  const color = settings.color;

  return (
    <div className="p-10 font-sans text-gray-800 text-[10pt] max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-tight text-gray-900 mb-2">
          {personalInfo.firstName} <span className="font-semibold">{personalInfo.lastName}</span>
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-xl text-gray-500 font-light mb-4" style={{ color }}>{personalInfo.jobTitle}</p>
        )}
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-8">
          <p className="text-gray-600 leading-relaxed text-base">{summary}</p>
        </section>
      )}

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="col-span-8 space-y-8">
          {['experience', 'projects', 'custom', 'achievements'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'experience':
                return experience.length > 0 && (
                  <section key="experience">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Experience</h2>
                    <div className="space-y-6">
                      {experience.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-semibold text-gray-900 text-base">{exp.position}</h3>
                            <span className="text-sm text-gray-500">
                              {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          <div className="text-gray-600 font-medium mb-2" style={{ color }}>{exp.company}</div>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'projects':
                return projects.length > 0 && (
                  <section key="projects">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Selected Projects</h2>
                    <div className="space-y-5">
                      {projects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                            {proj.link && <span className="text-xs text-gray-400">{proj.link}</span>}
                          </div>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{proj.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'custom':
                return customSection.items.length > 0 && (
                  <section key="custom">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">{customSection.title}</h2>
                    <div className="space-y-5">
                      {customSection.items.map((item) => (
                        <div key={item.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            {item.subtitle && <span className="text-sm text-gray-500">{item.subtitle}</span>}
                          </div>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'achievements':
                return achievements && (
                  <section key="achievements">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Achievements</h2>
                    <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{achievements}</p>
                  </section>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Right Column */}
        <div className="col-span-4 space-y-8">
          {['education', 'skills', 'languages', 'certifications', 'hobbies'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'education':
                return education.length > 0 && (
                  <section key="education">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Education</h2>
                    <div className="space-y-4">
                      {education.map((edu) => (
                        <div key={edu.id}>
                          <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                          <div className="text-gray-600 text-sm mb-1">{edu.field}</div>
                          <div className="text-gray-500 text-xs mb-1">{edu.institution}</div>
                          <div className="text-gray-400 text-xs">
                            {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'skills':
                return skills.length > 0 && (
                  <section key="skills">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span 
                          key={skill.id} 
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md border border-gray-200"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </section>
                );
              case 'languages':
                return languages.length > 0 && (
                  <section key="languages">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Languages</h2>
                    <div className="space-y-2">
                      {languages.map((lang) => (
                        <div key={lang.id} className="flex justify-between text-sm">
                          <span className="text-gray-800">{lang.name}</span>
                          <span className="text-gray-500">{lang.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'certifications':
                return certifications.length > 0 && (
                  <section key="certifications">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Certifications</h2>
                    <div className="space-y-3">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="text-sm">
                          <div className="font-medium text-gray-800">{cert.name}</div>
                          <div className="text-gray-500 text-xs">{cert.issuer} {cert.date && `• ${cert.date}`}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'hobbies':
                return hobbies && (
                  <section key="hobbies">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Hobbies</h2>
                    <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{hobbies}</p>
                  </section>
                );
              default:
                return null;
            }
          })}
        </div>
      </div>
    </div>
  );
};
