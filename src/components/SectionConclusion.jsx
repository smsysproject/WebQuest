import React, { useState } from 'react';
import { Award, ChevronDown, ChevronUp, Sparkles, Terminal, Layers, Zap, ShieldCheck, HelpCircle, CheckCircle } from 'lucide-react';
import { REFLECTION_QUESTIONS, NEXT_STEPS_TOPICS } from '../data/webquestData';

export default function SectionConclusion() {
  const [openQuestion, setOpenQuestion] = useState(0);

  const toggleQuestion = (idx) => {
    setOpenQuestion(openQuestion === idx ? null : idx);
  };

  const getTopicIcon = (iconName) => {
    switch(iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5 text-cyan-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-purple-400" />;
      default: return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="conclusion" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
            06
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Conclusión y Competencias Consolidadas
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-12">
          Síntesis de los aprendizajes alcanzados, balance entre destrezas técnicas y blandas, y el mapa de ruta hacia el dominio avanzado de Microsoft SQL Server.
        </p>

        {/* Competencies Mastered Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Technical Competencies */}
          <div className="bg-slate-900/80 rounded-2xl p-6 sm:p-7 border border-cyan-500/30 shadow-xl">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              <Terminal className="w-4 h-4" />
              <span>Competencias Técnicas Clave</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              De Hojas de Cálculo a RDBMS Empresarial
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Capacidad probada para transformar entidades no estructuradas en esquemas normalizados hasta la Tercera Forma Normal (3FN).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Dominio de la sintaxis DDL y DML de Transact-SQL, implementando llaves primarias compuestas y relaciones foráneas consistentes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Protección del dato mediante constraints de verificación (CHECK), valores predeterminados (DEFAULT) y reglas de unicidad.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Extracción de métricas de negocio cruzadas mediante consultas multitable con INNER y LEFT JOIN.</span>
              </li>
            </ul>
          </div>

          {/* Soft & Collaborative Competencies */}
          <div className="bg-slate-900/80 rounded-2xl p-6 sm:p-7 border border-emerald-500/30 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              <Award className="w-4 h-4" />
              <span>Competencias Profesionales y Blandas</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Trabajo Colaborativo en el Mundo Real
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Coordinación eficaz con distribución de responsabilidades especializadas (Arquitecto, Desarrollador, Auditor QA).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Uso disciplinado de herramientas digitales modernas: tableros Kanban (Trello), control de versiones (GitHub) y documentos compartidos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Capacidad de retroalimentación crítica constructiva mediante el ejercicio formal de revisión por pares.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Comunicación técnica clara en formato de informe de consultoría gerencial.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Metacognitive Questions Accordion */}
        <div className="mb-16">
          <div className="mb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Metacognición y Pensamiento Crítico
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Preguntas de Reflexión para el Estudiante
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Despliega cada interrogante para profundizar en la trascendencia del modelo relacional.
            </p>
          </div>

          <div className="space-y-3">
            {REFLECTION_QUESTIONS.map((q, idx) => {
              const isOpen = openQuestion === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleQuestion(idx)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0" />
                      <span>{q.question}</span>
                    </span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 bg-slate-950/40">
                      <div className="p-4 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-cyan-100">
                        {q.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Next Steps in SQL Server Mastery */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Ruta de Continuidad Profesional
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Próximos Pasos en Microsoft SQL Server
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Temas avanzados para explorar tras culminar con éxito este WebQuest:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NEXT_STEPS_TOPICS.map((topic, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 rounded-lg bg-slate-800 w-fit mb-3">
                    {getTopicIcon(topic.icon)}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">
                    {topic.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {topic.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-emerald-400">
                  Nivel Avanzado →
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
