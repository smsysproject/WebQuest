import React from 'react';
import { Users, GitBranch, Kanban, Video, FileText, ExternalLink, ShieldCheck, Sparkles, GraduationCap } from 'lucide-react';
import { TEAM_MEMBERS, COLLABORATIVE_EVIDENCES } from '../data/webquestData';

export default function SectionTeam() {
  const getEvidenceIcon = (iconName) => {
    switch(iconName) {
      case 'GitBranch': return <GitBranch className="w-6 h-6 text-cyan-400" />;
      case 'Kanban': return <Kanban className="w-6 h-6 text-emerald-400" />;
      case 'Video': return <Video className="w-6 h-6 text-purple-400" />;
      case 'FileText': return <FileText className="w-6 h-6 text-amber-400" />;
      default: return <FileText className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="equipo" className="py-16 md:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-mono font-bold text-sm">
            07
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Equipo y Evidencias de Trabajo Colaborativo
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-12">
          Diseñado y estructurado por los participantes del Posgrado en Habilitación Docente, mención Didáctica de la Informática, demostrando rigurosidad técnica y pedagógica.
        </p>

        {/* 1. Exact Creators Profile Cards */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-purple-400 text-xs font-mono font-semibold tracking-wider uppercase mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Autores y Desarrolladores del WebQuest</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
            Comité de Diseño Curricular y Técnico
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/40 shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />

                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${member.color} text-white font-mono font-black text-lg flex items-center justify-center shadow-lg`}>
                    {member.avatar}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {member.name}
                    </h4>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                      {member.role}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {member.focus}
                </p>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Especialidad Didáctica</span>
                  <span className="text-emerald-400 font-bold">Activo</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Collaborative Evidence Cards (GitHub, Trello, Meetings, Google Docs) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                Auditoría de Transparencia y Sinergia
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Galería de Evidencias de Trabajo en Equipo
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
              4 Artefactos Auditables
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLABORATIVE_EVIDENCES.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900/70 rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                      {getEvidenceIcon(item.icon)}
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs font-mono text-slate-400 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Editable Link Button */}
                <div className="pt-4 border-t border-slate-800">
                  <a
                    href={item.url}
                    onClick={(e) => {
                      if (item.url === '#') {
                        e.preventDefault();
                        alert(`Enlace a [${item.title}]: Este botón tiene configurado el placeholder '#' en el código fuente (src/data/webquestData.js). Puedes reemplazarlo por el enlace web real a tu repositorio, tablero o documento cuando lo desees.`);
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-cyan-950/80 text-cyan-300 hover:text-cyan-200 border border-slate-700 hover:border-cyan-500/50 text-xs sm:text-sm font-semibold transition-all group"
                  >
                    <span>{item.actionText}</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                  <p className="text-[11px] text-slate-500 font-mono text-center mt-2">
                    {item.url === '#' ? '(Placeholder "#" editable en webquestData.js)' : 'Enlace verificado'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
