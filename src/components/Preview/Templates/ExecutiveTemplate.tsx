import React from 'react';
import { ResumeData } from '../../../types';

export const ExecutiveTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, hobbies, achievements, customSection, settings } = data;
  const color = settings.color;

  return (
    <div className="p-8 font-sans text-gray-800 text-[10pt] bg-white">
      {/* Header */}
      <header className="border-b-4 pb-6 mb-6" style={{ borderColor: color }}>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900 mb-1">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            {personalInfo.jobTitle && (
              <h2 className="text-xl font-bold uppercase tracking-widest" style={{ color }}>{personalInfo.jobTitle}</h2>
            )}
          </div>
          <div className="text-right text-sm text-gray-600 space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
            {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <p className="text-gray-700 leading-relaxed font-medium text-base">{summary}</p>
        </section>
      )}

      <div className="grid grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="col-span-2 space-y-6">
          {['experience', 'projects', 'custom', 'achievements'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'experience':
                return experience.length > 0 && (
                  <section key="experience">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Professional Experience</h2>
                    <div className="space-y-5">
                      {experience.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold text-gray-900 text-lg">{exp.position}</h3>
                            <span className="text-sm font-bold text-gray-500 uppercase">
                              {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          <div className="font-bold mb-2" style={{ color }}>{exp.company}</div>
                          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'projects':
                return projects.length > 0 && (
                  <section key="projects">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Key Projects</h2>
                    <div className="space-y-4">
                      {projects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold text-gray-900">{proj.name}</h3>
                          </div>
                          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{proj.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'custom':
                return customSection.items.length > 0 && (
                  <section key="custom">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>{customSection.title}</h2>
                    <div className="space-y-4">
                      {customSection.items.map((item) => (
                        <div key={item.id}>
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                            {item.subtitle && <span className="text-sm font-bold text-gray-500">{item.subtitle}</span>}
                          </div>
                          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'achievements':
                return achievements && (
                  <section key="achievements">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Achievements</h2>
                    <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{achievements}</p>
                  </section>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Sidebar Column */}
        <div className="col-span-1 space-y-6">
          {['education', 'skills', 'certifications', 'languages', 'hobbies'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'education':
                return education.length > 0 && (
                  <section key="education">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Education</h2>
                    <div className="space-y-4">
                      {education.map((edu) => (
                        <div key={edu.id}>
                          <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                          <div className="text-gray-700 font-medium text-sm mb-1">{edu.field}</div>
                          <div className="text-gray-600 text-sm mb-1">{edu.institution}</div>
                          <div className="text-gray-500 text-xs font-bold uppercase">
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
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Core Competencies</h2>
                    <ul className="list-square list-inside space-y-1 text-sm font-medium text-gray-700">
                      {skills.map((skill) => (
                        <li key={skill.id} className="marker:text-current" style={{ color }}>
                          <span className="text-gray-700">{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              case 'certifications':
                return certifications.length > 0 && (
                  <section key="certifications">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Certifications</h2>
                    <div className="space-y-3">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="text-sm">
                          <div className="font-bold text-gray-900">{cert.name}</div>
                          <div className="text-gray-600">{cert.issuer}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'languages':
                return languages.length > 0 && (
                  <section key="languages">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Languages</h2>
                    <div className="space-y-2">
                      {languages.map((lang) => (
                        <div key={lang.id} className="text-sm">
                          <span className="font-bold text-gray-900">{lang.name}</span>
                          <span className="text-gray-600 ml-2">{lang.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'hobbies':
                return hobbies && (
                  <section key="hobbies">
                    <h2 className="text-lg font-black uppercase tracking-wider border-b-2 mb-4 pb-1" style={{ borderColor: color }}>Hobbies</h2>
                    <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{hobbies}</p>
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
