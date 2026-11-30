import React, { useState } from 'react';
import { Award, CheckSquare, RotateCcw, HelpCircle, Check, AlertCircle, Info, Sparkles } from 'lucide-react';
import { RUBRIC_CRITERIA } from '../data/webquestData';

export default function SectionEvaluation() {
  // Default score state: initialize with excellent levels (full score)
  const [selectedLevels, setSelectedLevels] = useState({
    modeling: 0,
    tsql: 0,
    tech_resources: 0,
    collaboration: 0,
    creativity_report: 0
  });

  const handleSelectLevel = (criterionId, levelIndex) => {
    setSelectedLevels(prev => ({
      ...prev,
      [criterionId]: levelIndex
    }));
  };

  const handleReset = () => {
    setSelectedLevels({
      modeling: 0,
      tsql: 0,
      tech_resources: 0,
      collaboration: 0,
      creativity_report: 0
    });
  };

  // Calculate total score
  const totalScore = RUBRIC_CRITERIA.reduce((acc, crit) => {
    const selectedIdx = selectedLevels[crit.id] ?? 0;
    return acc + crit.levels[selectedIdx].score;
  }, 0);

  // Determine qualitative performance label
  const getPerformanceFeedback = (score) => {
    if (score >= 90) {
      return {
        label: 'Desempeño Sobresaliente / Nivel Consultoría Élite',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-950/50 border-emerald-500/40',
        badgeColor: 'bg-emerald-500 text-slate-950',
        desc: '¡Excelente trabajo! La base de datos cumple con los estándares más rigurosos de la industria: normalización 3FN impecable, código T-SQL con restricciones sólidas y trabajo en equipo ejemplar.'
      };
    } else if (score >= 75) {
      return {
        label: 'Desempeño Bueno / Cumplimiento Satisfactorio',
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-950/50 border-cyan-500/40',
        badgeColor: 'bg-cyan-500 text-slate-950',
        desc: 'Buen trabajo. La arquitectura relacional es funcional y resuelve los requerimientos principales, con oportunidades de mejora menores en consultas avanzadas o documentación técnica.'
      };
    } else if (score >= 60) {
      return {
        label: 'En Proceso / Requiere Ajustes de Integridad',
        color: 'text-amber-400',
        bgColor: 'bg-amber-950/50 border-amber-500/40',
        badgeColor: 'bg-amber-500 text-slate-950',
        desc: 'El proyecto requiere revisión: se detectan vulnerabilidades de normalización, falta de llaves foráneas o evidencias insuficientes de trabajo colaborativo.'
      };
    } else {
      return {
        label: 'Nivel Inicial / Intervención Requerida',
        color: 'text-red-400',
        bgColor: 'bg-red-950/50 border-red-500/40',
        badgeColor: 'bg-red-500 text-white',
        desc: 'El esquema no está normalizado y el script presenta fallos críticos de ejecución. Se recomienda agendar una tutoría urgente con el docente facilitador.'
      };
    }
  };

  const feedback = getPerformanceFeedback(totalScore);

  return (
    <section id="evaluacion" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
            04
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Evaluación: Rúbrica Interactiva Automatizada
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-8">
          Rúbrica analítica por competencias basada en 5 criterios ponderados sobre 100 puntos. Los estudiantes o docentes pueden seleccionar interactivamente el nivel de cada dimensión para calcular el puntaje global en tiempo real.
        </p>

        {/* Live Score Sticky Summary Banner */}
        <div className={`p-6 rounded-2xl border mb-12 shadow-2xl transition-all duration-300 ${feedback.bgColor}`}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-slate-950/80 border border-slate-700 flex flex-col items-center justify-center shadow-inner">
                  <span className="text-3xl font-black font-mono text-white tracking-tight">
                    {totalScore}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">/ 100 PTS</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${feedback.badgeColor}`}>
                    {totalScore >= 90 ? 'A+' : totalScore >= 75 ? 'B' : totalScore >= 60 ? 'C' : 'D'}
                  </span>
                  <h3 className={`text-base sm:text-lg font-bold ${feedback.color}`}>
                    {feedback.label}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                  {feedback.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all"
              >
                <RotateCcw className="w-4 h-4 text-cyan-400" />
                <span>Reiniciar Rúbrica</span>
              </button>
            </div>
          </div>
        </div>

        {/* Rubric Criteria Cards */}
        <div className="space-y-8">
          {RUBRIC_CRITERIA.map((crit, cIdx) => {
            const currentSelected = selectedLevels[crit.id] ?? 0;
            const currentScore = crit.levels[currentSelected].score;

            return (
              <div
                key={crit.id}
                className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-xl"
              >
                {/* Criterion Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Criterio 0{cIdx + 1} • Ponderación Máxima: {crit.weight} Pts
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold text-white mt-1">
                      {crit.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">Puntuación asignada:</span>
                    <span className="text-sm font-mono font-bold px-3 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {currentScore} / {crit.weight} pts
                    </span>
                  </div>
                </div>

                {/* Level selector grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {crit.levels.map((lvl, lIdx) => {
                    const isChosen = currentSelected === lIdx;
                    return (
                      <button
                        key={lIdx}
                        onClick={() => handleSelectLevel(crit.id, lIdx)}
                        className={`text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                          isChosen
                            ? 'bg-slate-800/90 border-cyan-500 shadow-md shadow-cyan-950/60 ring-1 ring-cyan-500/40'
                            : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/60 hover:border-slate-600'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                              isChosen
                                ? 'bg-cyan-500 text-slate-950'
                                : 'bg-slate-700 text-slate-300'
                            }`}>
                              {lvl.score} Pts
                            </span>
                            <span className={`text-xs font-semibold ${isChosen ? 'text-cyan-300' : 'text-slate-400'}`}>
                              {lvl.label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {lvl.desc}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                          <span className={isChosen ? 'text-cyan-400 font-semibold flex items-center gap-1' : 'text-slate-500'}>
                            {isChosen ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Seleccionado</span>
                              </>
                            ) : (
                              'Hacer clic para asignar'
                            )}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
