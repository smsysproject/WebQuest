import React, { useState } from 'react';
import { Workflow, ChevronDown, ChevronUp, Copy, Check, ExternalLink, Lightbulb, Terminal, ArrowRight, Code, BookOpen, Layers, ShieldCheck, CheckCircle } from 'lucide-react';
import { PROCESS_PHASES, SAMPLE_TSQL_CODE, TECH_RESOURCES } from '../data/webquestData';

export default function SectionProcess() {
  const [activePhase, setActivePhase] = useState(1);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(SAMPLE_TSQL_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="proceso" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
            03
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Proceso y Recursos Tecnológicos
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-12">
          La hoja de ruta paso a paso dividida en 4 fases metodológicas interactivas, respaldada por herramientas de software profesionales y recursos de aprendizaje de libre acceso.
        </p>

        {/* 4 Interactive Phases Accordion / Stepper */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Workflow className="w-5 h-5 text-cyan-400" />
              <span>Fases del Proyecto (Ruta de Trabajo)</span>
            </h3>
            <span className="text-xs font-mono text-cyan-400">
              Paso {activePhase} de 4
            </span>
          </div>

          {/* Stepper buttons indicator */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-6">
            {PROCESS_PHASES.map((p) => {
              const isActive = activePhase === p.phase;
              return (
                <button
                  key={p.phase}
                  onClick={() => setActivePhase(p.phase)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-cyan-950/80 border-cyan-500 text-white shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/50'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-cyan-400">FASE 0{p.phase}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{p.duration}</span>
                  </div>
                  <div className="text-xs font-semibold truncate text-slate-200">
                    {p.title.split(':')[1] || p.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Card */}
          {PROCESS_PHASES.map((p) => {
            if (p.phase !== activePhase) return null;
            return (
              <div
                key={p.phase}
                className="bg-slate-900/90 rounded-2xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl animate-fadeIn"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                      Fase 0{p.phase} • {p.duration}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white mt-3">
                      {p.title}
                    </h4>
                  </div>
                </div>

                <div className="mb-6">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
                    Objetivo Principal de esta Fase:
                  </h5>
                  <p className="text-sm sm:text-base text-slate-200 font-medium bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
                    {p.objective}
                  </p>
                </div>

                {/* Steps Checklist */}
                <div className="mb-8">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-4">
                    Acciones y Entregables Específicos:
                  </h5>
                  <div className="space-y-3">
                    {p.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-800/30 border border-slate-700/40">
                        <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          {idx + 1}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pro Tip Box */}
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-amber-950/30 border border-amber-900/50 text-amber-200 text-xs sm:text-sm">
                  <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block mb-0.5 font-mono">RECOMENDACIÓN METODOLÓGICA:</strong>
                    <span>{p.tip}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* T-SQL Sample Code Box with Copy Feature */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                Código Base para el Desarrollador T-SQL
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 flex items-center gap-2">
                <Code className="w-5 h-5 text-emerald-400" />
                <span>Script T-SQL de Ejemplo: Esquema Normalizado (3FN)</span>
              </h3>
            </div>

            <button
              onClick={handleCopyCode}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 ${
                copiedCode
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600'
              }`}
            >
              {copiedCode ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" />
                  <span>¡Código Copiado al Portapapeles!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-cyan-400" />
                  <span>Copiar Script SQL</span>
                </>
              )}
            </button>
          </div>

          {/* Code Viewer Panel */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-[#070b14] shadow-2xl">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-slate-300 font-semibold">Mision_SQL_Server_Schema.sql</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800 text-[11px]">
                  T-SQL (SQL Server 2022)
                </span>
                <span className="text-slate-400 hidden sm:inline">110 Líneas</span>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-4 sm:p-6 max-h-[480px] overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 select-text bg-[#090d16]">
              <pre className="whitespace-pre overflow-x-auto text-slate-300">
                <code>{SAMPLE_TSQL_CODE}</code>
              </pre>
            </div>

            {/* Terminal Footer with testing tip */}
            <div className="px-4 py-3 bg-slate-950/80 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
              <span>💡 Puedes pegar y ejecutar este script directamente en <strong>db&lt;&gt;fiddle</strong> seleccionando <em>MS SQL Server</em>.</span>
              <a
                href="https://dbfiddle.uk/?rdbms=sqlserver_2019"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
              >
                <span>Probar en db&lt;&gt;fiddle</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Technological Resources Integration Cards */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Ecosistema Digital de Aprendizaje
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Recursos Tecnológicos Recomendados (Enlaces Reales)
            </h3>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl">
              Herramientas de software en la nube, plataformas colaborativas y documentación oficial para garantizar una experiencia de aprendizaje inmersiva.
            </p>
          </div>

          <div className="space-y-8">
            {TECH_RESOURCES.map((group, groupIdx) => (
              <div key={groupIdx} className="bg-slate-900/60 rounded-2xl p-6 sm:p-7 border border-slate-800">
                <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-300 mb-5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>{group.category}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {group.items.map((res, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="rounded-xl p-5 bg-slate-800/40 border border-slate-700/60 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">
                            {res.badge}
                          </span>
                        </div>
                        <h5 className="text-base font-bold text-white mb-2">
                          {res.name}
                        </h5>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">
                          {res.desc}
                        </p>
                      </div>

                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-slate-900 hover:bg-cyan-950/80 text-cyan-300 hover:text-cyan-200 border border-slate-700 hover:border-cyan-500/50 text-xs font-semibold transition-all group"
                      >
                        <span>{res.actionLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
