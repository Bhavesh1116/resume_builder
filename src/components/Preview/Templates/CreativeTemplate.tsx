import React from 'react';
import { ResumeData } from '../../../types';

export const CreativeTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, hobbies, achievements, customSection, settings } = data;
  const color = settings.color;

  return (
    <div className="min-h-[297mm] font-sans text-gray-800 text-[10pt] bg-[#fdfdfd]">
      {/* Header */}
      <header className="relative overflow-hidden p-10 text-white" style={{ backgroundColor: color }}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-black opacity-10 rounded-full translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="relative z-10 flex items-center gap-8">
          {personalInfo.photo && (
            <img 
              src={personalInfo.photo} 
              alt="Profile" 
              className="w-32 h-32 rounded-2xl object-cover shadow-2xl border-4 border-white/20 rotate-3"
            />
          )}
          <div>
            <h1 className="text-5xl font-black tracking-tight mb-2 drop-shadow-md">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            {personalInfo.jobTitle && (
              <h2 className="text-2xl font-medium text-white/90 tracking-wide">{personalInfo.jobTitle}</h2>
            )}
          </div>
        </div>
      </header>

      <div className="p-10 grid grid-cols-12 gap-10">
        {/* Left Column */}
        <div className="col-span-4 space-y-8">
          {/* Contact */}
          <section className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Contact</h2>
            <div className="space-y-3 text-sm font-medium text-gray-600">
              {personalInfo.email && <div className="flex items-center gap-2"><span>✉</span> {personalInfo.email}</div>}
              {personalInfo.phone && <div className="flex items-center gap-2"><span>☎</span> {personalInfo.phone}</div>}
              {personalInfo.location && <div className="flex items-center gap-2"><span>⚲</span> {personalInfo.location}</div>}
              {personalInfo.linkedin && <div className="flex items-center gap-2"><span>in</span> {personalInfo.linkedin}</div>}
              {personalInfo.website && <div className="flex items-center gap-2"><span>🌐</span> {personalInfo.website}</div>}
            </div>
          </section>

          {['skills', 'education', 'languages', 'certifications'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'skills':
                return skills.length > 0 && (
                  <section key="skills">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Expertise</h2>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span 
                          key={skill.id} 
                          className="px-3 py-1.5 text-xs font-bold rounded-full text-white shadow-sm"
                          style={{ backgroundColor: color }}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </section>
                );
              case 'education':
                return education.length > 0 && (
                  <section key="education">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Education</h2>
                    <div className="space-y-4">
                      {education.map((edu) => (
                        <div key={edu.id} className="relative pl-4 border-l-2 border-gray-200">
                          <div className="absolute w-2 h-2 rounded-full -left-[5px] top-1.5" style={{ backgroundColor: color }}></div>
                          <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                          <div className="text-gray-600 text-sm font-medium">{edu.institution}</div>
                          <div className="text-gray-400 text-xs mt-1">
                            {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'languages':
                return languages.length > 0 && (
                  <section key="languages">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Languages</h2>
                    <div className="space-y-3">
                      {languages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <span className="font-bold text-gray-900 text-sm">{lang.name}</span>
                          <span className="text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded-md shadow-sm">{lang.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'certifications':
                return certifications.length > 0 && (
                  <section key="certifications">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Certifications</h2>
                    <div className="space-y-3">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <h3 className="font-bold text-gray-900 text-sm">{cert.name}</h3>
                          <div className="text-xs text-gray-600 mt-1">{cert.issuer} {cert.date && `• ${cert.date}`}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Right Column */}
        <div className="col-span-8 space-y-8">
          {/* Summary */}
          {summary && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Profile</h2>
              <p className="text-gray-600 leading-relaxed text-base font-medium">{summary}</p>
            </section>
          )}

          {['experience', 'projects', 'custom', 'achievements', 'hobbies'].sort((a, b) => settings.sectionOrder.indexOf(a) - settings.sectionOrder.indexOf(b)).map((sectionId) => {
            switch (sectionId) {
              case 'experience':
                return experience.length > 0 && (
                  <section key="experience">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Experience</h2>
                    <div className="space-y-6">
                      {experience.map((exp) => (
                        <div key={exp.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-bold text-gray-900 text-lg">{exp.position}</h3>
                              <div className="text-gray-600 font-medium" style={{ color }}>{exp.company}</div>
                            </div>
                            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                              {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed mt-3">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'projects':
                return projects.length > 0 && (
                  <section key="projects">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Projects</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {projects.map((proj) => (
                        <div key={proj.id} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                          <h3 className="font-bold text-gray-900 mb-1">{proj.name}</h3>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed line-clamp-3">{proj.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              case 'custom':
                return customSection.items.length > 0 && (
                  <section key="custom">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>{customSection.title}</h2>
                    <div className="space-y-4">
                      {customSection.items.map((item) => (
                        <div key={item.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                            {item.subtitle && <span className="text-xs font-bold text-gray-500">{item.subtitle}</span>}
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
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Achievements</h2>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{achievements}</p>
                    </div>
                  </section>
                );
              case 'hobbies':
                return hobbies && (
                  <section key="hobbies">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color }}>Hobbies</h2>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{hobbies}</p>
                    </div>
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
