import React, { useState } from 'react';
import { 
  School, Award, CheckSquare, RotateCcw, Copy, Check, Flag, 
  ExternalLink, Users, GitBranch, Kanban, Video, FileText, 
  ShieldCheck, Sparkles, BookOpen, ChevronRight, CheckCircle2, 
  Download, Terminal, Database, ArrowUpRight
} from 'lucide-react';
import { 
  RUBRIC_CRITERIA, DOCENTE_CHECKPOINTS, TEAM_MEMBERS, 
  COLLABORATIVE_EVIDENCES 
} from '../data/webquestData';

export default function TeacherDashboard({ authUser, onOpenManual }) {
  // Rubric state (defaults to perfect score)
  const [selectedLevels, setSelectedLevels] = useState({
    modeling: 0,
    tsql: 0,
    tech_resources: 0,
    collaboration: 0,
    creativity_report: 0
  });

  const [studentGroupName, setStudentGroupName] = useState('Grupo 01 — Consultores Delta');
  const [copiedGrades, setCopiedGrades] = useState(false);

  const handleSelectLevel = (criterionId, levelIndex) => {
    setSelectedLevels(prev => ({ ...prev, [criterionId]: levelIndex }));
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

  const totalScore = RUBRIC_CRITERIA.reduce((acc, crit) => {
    const selectedIdx = selectedLevels[crit.id] ?? 0;
    return acc + crit.levels[selectedIdx].score;
  }, 0);

  const getPerformanceFeedback = (score) => {
    if (score >= 90) {
      return {
        grade: 'A+',
        label: 'Desempeño Sobresaliente / Nivel Consultoría Élite',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-950/60 border-emerald-500/40',
        badgeColor: 'bg-emerald-500 text-slate-950',
        desc: 'Excelente trabajo. El modelo relacional está en 3FN estricta, el script T-SQL incluye constraints sólidos y consultas analíticas impecables.'
      };
    } else if (score >= 75) {
      return {
        grade: 'B',
        label: 'Desempeño Bueno / Cumplimiento Satisfactorio',
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-950/60 border-cyan-500/40',
        badgeColor: 'bg-cyan-500 text-slate-950',
        desc: 'Buen trabajo. La arquitectura relacional es funcional y resuelve los requerimientos principales, con detalles menores en consultas avanzadas.'
      };
    } else if (score >= 60) {
      return {
        grade: 'C',
        label: 'En Proceso / Requiere Ajustes de Integridad',
        color: 'text-amber-400',
        bgColor: 'bg-amber-950/60 border-amber-500/40',
        badgeColor: 'bg-amber-500 text-slate-950',
        desc: 'El proyecto requiere revisión: se detectan redundancias, dependencias transitivas o falta de restricciones CHECK / FOREIGN KEY.'
      };
    } else {
      return {
        grade: 'D',
        label: 'Nivel Inicial / Intervención Requerida',
        color: 'text-red-400',
        bgColor: 'bg-red-950/60 border-red-500/40',
        badgeColor: 'bg-red-500 text-white',
        desc: 'El esquema no está normalizado y el script presenta fallos críticos de ejecución. Se requiere tutoría docente urgente.'
      };
    }
  };

  const feedback = getPerformanceFeedback(totalScore);

  const handleCopyGrades = () => {
    let breakdownText = '';
    RUBRIC_CRITERIA.forEach((crit) => {
      const selectedIdx = selectedLevels[crit.id] ?? 0;
      const lvl = crit.levels[selectedIdx];
      breakdownText += `• ${crit.name}: ${lvl.score}/${crit.weight} pts (${lvl.label})\n`;
    });

    const exportReport = `=====================================================
DICTAMEN DE EVALUACIÓN DOCENTE — WEBQUEST SQL SERVER
=====================================================
• Facilitador: ${authUser?.name || 'Profesor'} (${authUser?.email || ''})
• Equipo Evaluado: ${studentGroupName}
• Fecha de Evaluación: ${new Date().toLocaleDateString('es-ES')}

DESGLOSE POR CRITERIOS:
${breakdownText}
-----------------------------------------------------
CALIFICACIÓN FINAL: ${totalScore} / 100 PUNTOS (${feedback.grade})
NIVEL DE LOGRO: ${feedback.label}
OBSERVACIÓN GENERAL:
${feedback.desc}
=====================================================`;

    navigator.clipboard.writeText(exportReport);
    setCopiedGrades(true);
    setTimeout(() => setCopiedGrades(false), 2500);
  };

  const getEvidenceIcon = (iconName) => {
    switch(iconName) {
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-cyan-400" />;
      case 'Kanban': return <Kanban className="w-5 h-5 text-emerald-400" />;
      case 'Video': return <Video className="w-5 h-5 text-purple-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-amber-400" />;
      default: return <FileText className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="relative">
      
      {/* 1. HERO DEL FACILITADOR */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 border-b border-slate-800 bg-gradient-to-b from-emerald-950/20 via-slate-900/60 to-transparent relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-medium mb-4">
              <School className="w-4 h-4 text-emerald-400" />
              <span>Panel de Facilitación Docente</span>
              <span className="w-1 h-1 rounded-full bg-emerald-400" />
              <span className="font-semibold text-white">Didáctica de la Informática II</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Panel del Facilitador — <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">{authUser?.name}</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed mb-8">
              Entorno pedagógico para la evaluación formativa y sumativa del WebQuest. Califica proyectos con la rúbrica interactiva, audita los checkpoints intermedios y consulta las evidencias del Grupo 8.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-emerald-400 block mb-1">Escala Total</span>
                <span className="text-xl font-bold text-white font-mono">100 Pts</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-cyan-400 block mb-1">Dimensiones</span>
                <span className="text-xl font-bold text-white font-mono">5 Criterios</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-purple-400 block mb-1">Validaciones</span>
                <span className="text-xl font-bold text-white font-mono">2 Checkpoints</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-amber-400 block mb-1">Ruta Formativa</span>
                <span className="text-xl font-bold text-white font-mono">4 Fases</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#docente-rubrica"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Award className="w-4 h-4" />
                <span>Evaluar con Rúbrica (100 Pts)</span>
              </a>

              <a
                href="#docente-checkpoints"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
              >
                <Flag className="w-4 h-4 text-emerald-400" />
                <span>Supervisión de Checkpoints</span>
              </a>

              <a
                href="#docente-equipo"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
              >
                <Users className="w-4 h-4 text-purple-400" />
                <span>Grupo 8 y Evidencias</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN: RÚBRICA INTERACTIVA DE EVALUACIÓN (100 PUNTOS) */}
      <section id="docente-rubrica" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
              01
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Rúbrica Interactiva de Evaluación Analítica
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-8">
            Selecciona el nivel de desempeño alcanzado por el equipo en cada criterio. El cálculo de la calificación total sobre 100 puntos y su categorización cualitativa se actualizan en tiempo real.
          </p>

          {/* Calificación en tiempo real y Exportación */}
          <div className={`p-6 sm:p-7 rounded-2xl border mb-10 shadow-2xl transition-all duration-300 ${feedback.bgColor}`}>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-slate-950/80 border border-slate-700 flex flex-col items-center justify-center shadow-inner shrink-0">
                  <span className="text-3xl font-black font-mono text-white tracking-tight">
                    {totalScore}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">/ 100 PTS</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded ${feedback.badgeColor}`}>
                      Rango {feedback.grade}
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

              {/* Botones de Acción Docente */}
              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
                <div className="w-full sm:w-auto">
                  <input
                    type="text"
                    value={studentGroupName}
                    onChange={(e) => setStudentGroupName(e.target.value)}
                    placeholder="Nombre del grupo evaluado..."
                    className="w-full sm:w-56 px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  onClick={handleCopyGrades}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    copiedGrades
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  }`}
                >
                  {copiedGrades ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4 text-emerald-400" />}
                  <span>{copiedGrades ? '¡Calificación Copiada!' : 'Copiar Resumen de Nota'}</span>
                </button>

                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Reiniciar</span>
                </button>
              </div>

            </div>
          </div>

          {/* Criterios de la Rúbrica */}
          <div className="space-y-6">
            {RUBRIC_CRITERIA.map((crit, cIdx) => {
              const currentSelected = selectedLevels[crit.id] ?? 0;
              const currentScore = crit.levels[currentSelected].score;

              return (
                <div key={crit.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] font-mono uppercase text-slate-400">
                        Dimensión 0{cIdx + 1} • Ponderación: {crit.weight} Pts
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">{crit.name}</h4>
                    </div>
                    <span className="font-mono font-bold text-sm px-3 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800 w-fit">
                      Asignado: {currentScore} / {crit.weight} pts
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
                    {crit.levels.map((lvl, lIdx) => {
                      const isChosen = currentSelected === lIdx;
                      return (
                        <button
                          key={lIdx}
                          onClick={() => handleSelectLevel(crit.id, lIdx)}
                          className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                            isChosen
                              ? 'bg-slate-800/90 border-emerald-500 ring-1 ring-emerald-500/50 shadow-md'
                              : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/60'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                                isChosen ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                              }`}>
                                {lvl.score} Pts
                              </span>
                              <span className={`text-xs font-semibold ${isChosen ? 'text-emerald-300' : 'text-slate-400'}`}>
                                {lvl.label}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">{lvl.desc}</p>
                          </div>
                          <div className="mt-3 pt-2 border-t border-slate-700/60 text-[10px] text-right">
                            {isChosen ? (
                              <span className="text-emerald-400 font-bold flex items-center justify-end gap-1">
                                <Check className="w-3 h-3" /> Seleccionado
                              </span>
                            ) : (
                              <span className="text-slate-500">Asignar este nivel</span>
                            )}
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

      {/* 3. SECCIÓN: RECURSOS DEL FACILITADOR Y CHECKPOINTS */}
      <section id="docente-checkpoints" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-mono font-bold text-sm">
              02
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Recursos de Facilitación y Checkpoints Obligatorios
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-10">
            Guía metodológica para auditar el avance intermedio de los grupos, prevenir desviaciones conceptuales y supervisar la coevaluación entre pares.
          </p>

          {/* Los 2 Checkpoints */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {DOCENTE_CHECKPOINTS.map((cp, idx) => (
              <div key={idx} className="p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-purple-500/30 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800">
                    {cp.phase}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5" />
                    <span>{cp.status}</span>
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-2">{cp.checkpoint}</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">{cp.description}</p>

                <div className="space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  <strong className="text-slate-200 block mb-1">Criterios de Aprobación Docente:</strong>
                  {cp.requirements.map((req, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2">
                      <span className="text-purple-400 font-mono">•</span>
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Enlaces de Supervisión y Pautas de Revisión por Pares */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-300 mb-3 flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                <span>Herramientas Directas para Auditoría Rápida</span>
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Enlaces para verificar los artefactos entregados por los estudiantes en plataformas web externas:
              </p>
              <div className="space-y-2 text-xs">
                <a
                  href="https://dbfiddle.uk/?rdbms=sqlserver_2019"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-colors"
                >
                  <span className="font-semibold">Compilador db&lt;&gt;fiddle (SQL Server)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="https://app.diagrams.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-colors"
                >
                  <span className="font-semibold">Visualizador Draw.io (Diagramas DER)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="https://github.com/smsysproject/WebQuest.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-colors"
                >
                  <span className="font-semibold">Repositorio GitHub Oficial del Proyecto</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-emerald-300 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Pautas para Moderar la Revisión por Pares</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Para garantizar que la coevaluación entre estudiantes sea constructiva y rigurosa:
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Asignar parejas de grupos antes de iniciar la Fase 4 para que intercambien los scripts `.sql` y diagramas DER.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Exigir que la retroalimentación incluya al menos una sugerencia técnica con código o restricción aplicable.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Verificar que el equipo evaluado haya incorporado las mejoras en la entrega final.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 4. SECCIÓN: EQUIPO CREADOR Y EVIDENCIAS COLABORATIVAS */}
      <section id="docente-equipo" className="py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
              03
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Grupo 8: Didáctica de la Informática II
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-10">
            Diseño curricular y pedagógico elaborado por el equipo de docentes en formación para el Posgrado en Habilitación Docente.
          </p>

          {/* Tarjetas de Integrantes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {TEAM_MEMBERS.map((member, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-13 h-13 rounded-2xl bg-gradient-to-tr ${member.color} text-white font-mono font-bold text-base flex items-center justify-center shadow-lg p-3.5`}>
                    {member.avatar}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{member.name}</h4>
                    <span className="text-xs font-mono text-cyan-400">{member.role}</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{member.focus}</p>
                <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Comité Curricular Activo</span>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Evidencias Contundentes */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Galería de Evidencias de Trabajo Colaborativo</h3>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                4 Artefactos Auditables
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {COLLABORATIVE_EVIDENCES.map((item) => (
                <div key={item.id} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                        {getEvidenceIcon(item.icon)}
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-xs font-mono text-slate-400 mb-2">{item.subtitle}</p>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">{item.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 transition-colors"
                    >
                      <span>{item.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
