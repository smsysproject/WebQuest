import React, { useState, useEffect } from 'react';
import { 
  Database, GraduationCap, Sparkles, CheckCircle2, ChevronRight, BookOpen, 
  Target, Workflow, Network, FileCode, FileText, Cpu, Terminal, ShieldCheck, 
  Copy, Check, ExternalLink, Lightbulb, Code, Users, Award, HelpCircle, 
  ChevronDown, ChevronUp, Lock, Flag, ArrowUpRight
} from 'lucide-react';
import { 
  LEARNING_OBJECTIVES, TEAM_ROLES, PROCESS_PHASES, SAMPLE_TSQL_CODE, 
  TECH_RESOURCES, SELF_EVALUATION_ITEMS, REFLECTION_QUESTIONS, NEXT_STEPS_TOPICS 
} from '../data/webquestData';

export default function StudentDashboard({ authUser, onOpenManual }) {
  const [activeObjective, setActiveObjective] = useState(1);
  const [selectedRoleCard, setSelectedRoleCard] = useState(
    authUser?.teamRole?.includes('Desarrollador') ? 'developer' :
    authUser?.teamRole?.includes('QA') ? 'qa' : 'architect'
  );
  const [activePhase, setActivePhase] = useState(1);
  const [copiedCode, setCopiedCode] = useState(false);
  const [openQuestion, setOpenQuestion] = useState(0);

  // Checklist state stored in localStorage per student email
  const [checkedItems, setCheckedItems] = useState({
    item1: true,
    item2: true,
    item3: false,
    item4: false,
    item5: false,
    item6: false
  });

  useEffect(() => {
    if (authUser?.email) {
      const savedKey = `sql_webquest_checklist_${authUser.email}`;
      const saved = localStorage.getItem(savedKey);
      if (saved) {
        try {
          setCheckedItems(JSON.parse(saved));
        } catch (e) {
          // ignore
        }
      }
    }
  }, [authUser]);

  const toggleCheck = (id) => {
    setCheckedItems(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      if (authUser?.email) {
        localStorage.setItem(`sql_webquest_checklist_${authUser.email}`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / SELF_EVALUATION_ITEMS.length) * 100);

  // Peer review form
  const [peerData, setPeerData] = useState({
    reviewedTeam: 'Equipo Alfa (Consultora DataTech)',
    reviewerName: `${authUser?.name || 'Estudiante'} (${authUser?.teamRole || 'Consultor'})`,
    strength: 'Excelente identificación de las entidades principales en el DER y separación clara de tablas maestras vs transaccionales.',
    areaToImprove: 'Notamos que la tabla DetallePedidos aún no tiene la restricción CHECK para validar que la cantidad sea mayor a cero.',
    techSuggestion: 'Recomendamos agregar: CONSTRAINT CK_Detalle_Cantidad CHECK (Cantidad > 0) y considerar ON DELETE CASCADE para evitar registros huérfanos al eliminar una cabecera de pedido de prueba.'
  });
  const [copiedReview, setCopiedReview] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(SAMPLE_TSQL_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleCopyReview = () => {
    const textToCopy = `=====================================================
RETROALIMENTACIÓN DE REVISIÓN POR PARES (PEER REVIEW)
MISIÓN SQL SERVER: ARQUITECTOS DE DATOS
=====================================================
• Equipo Evaluado: ${peerData.reviewedTeam}
• Estudiante Evaluador: ${authUser?.name || 'Estudiante'} (${authUser?.email || ''})
• Rol en el Equipo: ${authUser?.teamRole || 'Consultor'}
• Fecha: ${new Date().toLocaleDateString('es-ES')}

1. FORTALEZA DETECTADA:
${peerData.strength}

2. ÁREA DE MEJORA IDENTIFICADA:
${peerData.areaToImprove}

3. SUGERENCIA TÉCNICA APLICABLE (T-SQL / DER):
${peerData.techSuggestion}

=====================================================`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedReview(true);
    setTimeout(() => setCopiedReview(false), 2500);
  };

  // Helper icons
  const getRoleIcon = (iconName) => {
    switch(iconName) {
      case 'Cpu': return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'Terminal': return <Terminal className="w-6 h-6 text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-purple-400" />;
      default: return <Cpu className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <div className="relative">
      
      {/* 1. HERO DEL ESTUDIANTE */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 border-b border-slate-800 bg-gradient-to-b from-cyan-950/20 via-slate-900/60 to-transparent relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Student badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-medium mb-4">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>Portal de Estudiante</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span className="font-semibold text-white">Rol Asignado: {authUser?.teamRole}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Bienvenido(a), <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">{authUser?.name}</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed mb-6">
              Tu equipo de consultoría tiene la misión de rescatar la infraestructura de datos de <strong className="text-white">NovaLogistics Corp</strong>, transformando hojas de cálculo frágiles en una base de datos relacional de grado empresarial en <strong className="text-cyan-300">Microsoft SQL Server (3FN)</strong>.
            </p>

            {/* Checklist progress banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 max-w-2xl mb-8">
              <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                <span className="text-slate-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Tu Avance en la Misión (Checklist):</span>
                </span>
                <span className="font-mono font-bold text-cyan-300">
                  {completedCount} de {SELF_EVALUATION_ITEMS.length} tareas ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#estudiante-tarea"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-cyan-500/20 transition-all"
              >
                <span>Ver Mi Tarea y Roles</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#estudiante-proceso"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
              >
                <Workflow className="w-4 h-4 text-cyan-400" />
                <span>Ir al Proceso (4 Fases)</span>
              </a>

              <button
                onClick={onOpenManual}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 border border-cyan-500/30 text-xs sm:text-sm font-semibold transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Manual Completo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN: INICIO Y ESCENARIO */}
      <section id="estudiante-inicio" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
              01
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Inicio y Escenario: El Caso NovaLogistics Corp
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-10">
            Conoce los antecedentes del problema empresarial y los objetivos de aprendizaje curriculares que debes alcanzar en este WebQuest.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-6 sm:p-7 border border-slate-800">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                Diagnóstico del Problema de Datos
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                NovaLogistics Corp aumentó sus ventas un 300%, pero la dispersión en hojas de cálculo está causando estragos:
              </p>
              <div className="space-y-3 mb-4 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/40 text-red-200">
                  <strong className="text-red-300">1. Redundancia crítica:</strong> Clientes con nombres y números duplicados con datos contradictorios.
                </div>
                <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/40 text-red-200">
                  <strong className="text-red-300">2. Inconsistencia transaccional:</strong> Pedidos registrados con precios desactualizados o productos sin stock.
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/40 text-emerald-200">
                  <strong className="text-emerald-300">3. Solución esperada:</strong> Estructura en SQL Server normalizada en 3FN con primary keys, foreign keys y constraints CHECK.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900/80 rounded-2xl p-6 sm:p-7 border border-cyan-500/20 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">
                  Ponderación de la Evaluación
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  El docente evaluará tu proyecto sobre <strong className="text-cyan-300">100 puntos</strong> en base a 5 dimensiones:
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-300">1. Modelado DER y 3FN</span>
                    <span className="font-mono font-bold text-cyan-400">20 pts</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-300">2. Calidad de Código T-SQL</span>
                    <span className="font-mono font-bold text-emerald-400">25 pts</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-300">3. Recursos y Herramientas</span>
                    <span className="font-mono font-bold text-purple-400">20 pts</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-300">4. Trabajo Colaborativo</span>
                    <span className="font-mono font-bold text-amber-400">20 pts</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-300">5. Calidad del Informe Técnico</span>
                    <span className="font-mono font-bold text-blue-400">15 pts</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                La rúbrica detallada está administrada por el facilitador en el panel docente.
              </div>
            </div>
          </div>

          {/* Objetivos de Aprendizaje */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
              Objetivos de Aprendizaje Medibles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
              {LEARNING_OBJECTIVES.map((obj) => (
                <div
                  key={obj.id}
                  onClick={() => setActiveObjective(obj.id)}
                  className={`cursor-pointer p-4 rounded-xl border text-left transition-all ${
                    activeObjective === obj.id
                      ? 'bg-slate-900 border-cyan-500 ring-1 ring-cyan-500/40 shadow-lg shadow-cyan-950'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                    OBJ-0{obj.id} • {obj.tag}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white mb-1.5">
                    {obj.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                    {obj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. SECCIÓN: MI TAREA Y ROLES */}
      <section id="estudiante-tarea" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
              02
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Mi Tarea y Roles Colaborativos
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-10">
            Conoce los 3 entregables formales requeridos y las responsabilidades asignadas a tu rol dentro del equipo de consultoría.
          </p>

          {/* Entregables */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-colors">
              <Network className="w-8 h-8 text-cyan-400 mb-3" />
              <h4 className="text-base font-bold text-white mb-1">1. Diagrama DER Completo</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Diseñado en Draw.io o dbdiagram.io con notación formal Crow's Foot y cardinalidades exactas (1:1, 1:N, N:M resueltas).
              </p>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                Formato: .PNG HD / .PDF
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors">
              <FileCode className="w-8 h-8 text-emerald-400 mb-3" />
              <h4 className="text-base font-bold text-white mb-1">2. Script T-SQL Ejecutable</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Script `.sql` sin errores con DDL, constraints de negocio (CHECK, DEFAULT), inserciones de prueba y consultas con JOIN.
              </p>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                Formato: .sql ejecutable
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 transition-colors">
              <FileText className="w-8 h-8 text-purple-400 mb-3" />
              <h4 className="text-base font-bold text-white mb-1">3. Informe Técnico de Consultoría</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Documento ejecutivo con portada, justificación de 3FN, diccionario de datos, casos de prueba QA y bitácora de reuniones.
              </p>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                Formato: PDF / Google Docs
              </span>
            </div>
          </div>

          {/* Tarjetas de Roles con destaque de TU ROL */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Especialización por Roles (3 Integrantes)
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              La tarjeta correspondiente a tu rol activo aparece resaltada. Puedes consultar también las tareas de tus compañeros.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_ROLES.map((role) => {
                const isStudentActiveRole = authUser?.teamRole?.toLowerCase().includes(role.title.toLowerCase().split(' ')[0]);
                const isSelected = selectedRoleCard === role.id;

                return (
                  <div
                    key={role.id}
                    onClick={() => setSelectedRoleCard(role.id)}
                    className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border flex flex-col justify-between relative ${
                      isStudentActiveRole
                        ? 'bg-slate-900 border-cyan-400 shadow-xl shadow-cyan-950/60 ring-2 ring-cyan-500/50'
                        : isSelected
                          ? 'bg-slate-900 border-slate-700 ring-1 ring-slate-600'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {isStudentActiveRole && (
                      <div className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Tu Rol Activo</span>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                          {getRoleIcon(role.icon)}
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${role.badgeBg}`}>
                          {role.title}
                        </span>
                      </div>

                      <h4 className="text-lg font-bold text-white mb-1">
                        {role.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mb-3">
                        {role.subtitle}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed mb-5">
                        {role.description}
                      </p>

                      <div className="mb-4">
                        <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Responsabilidades Clave:
                        </h5>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {role.responsibilities.map((resp, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-cyan-400 font-mono">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                      <strong className="text-slate-300">Entregable principal:</strong> {role.deliverables[0]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. SECCIÓN: PROCESO (4 FASES Y T-SQL) */}
      <section id="estudiante-proceso" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
              03
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Proceso de la Misión (4 Fases Paso a Paso)
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-8">
            Sigue la ruta metodológica semana por semana. Presta especial atención a los Checkpoints de aprobación obligatoria con el docente.
          </p>

          {/* Stepper buttons */}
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
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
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

          {/* Phase Detail */}
          {PROCESS_PHASES.map((p) => {
            if (p.phase !== activePhase) return null;
            return (
              <div key={p.phase} className="p-6 sm:p-7 rounded-2xl bg-slate-900/90 border border-cyan-500/30 mb-12 shadow-xl animate-fadeIn">
                <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {p.duration}
                    </span>
                    <h4 className="text-xl font-bold text-white mt-2">{p.title}</h4>
                  </div>
                  {p.phase === 1 && (
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800">
                        <Flag className="w-3.5 h-3.5" /> Checkpoint 1 (DER)
                      </span>
                    </div>
                  )}
                  {p.phase === 3 && (
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800">
                        <Flag className="w-3.5 h-3.5" /> Checkpoint 2 (T-SQL)
                      </span>
                    </div>
                  )}
                </div>

                <div className="mb-5">
                  <h5 className="text-xs font-mono uppercase text-slate-400 font-bold mb-1">Objetivo:</h5>
                  <p className="text-sm text-slate-200 bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                    {p.objective}
                  </p>
                </div>

                <div className="mb-6">
                  <h5 className="text-xs font-mono uppercase text-slate-400 font-bold mb-3">Acciones Requeridas:</h5>
                  <div className="space-y-2.5">
                    {p.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/40 text-xs sm:text-sm text-slate-300">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-950/30 border border-amber-900/50 text-amber-200 text-xs">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block mb-0.5 font-mono">RECOMENDACIÓN METODOLÓGICA:</strong>
                    <span>{p.tip}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Bloque T-SQL con botón de Copiar */}
          <div className="rounded-2xl border border-slate-700 bg-[#070b14] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900/90 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-300 font-semibold">Mision_SQL_Server_Schema.sql</span>
              </div>
              <button
                onClick={handleCopyCode}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  copiedCode
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copiedCode ? '¡Copiado!' : 'Copiar Script SQL'}</span>
              </button>
            </div>

            <div className="p-4 sm:p-6 max-h-[420px] overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 select-text bg-[#090d16]">
              <pre className="whitespace-pre overflow-x-auto">
                <code>{SAMPLE_TSQL_CODE}</code>
              </pre>
            </div>
            
            <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>💡 Prueba y compila este script directamente en <strong>db&lt;&gt;fiddle</strong> (SQL Server 2019/2022).</span>
              <a
                href="https://dbfiddle.uk/?rdbms=sqlserver_2019"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
              >
                <span>Abrir db&lt;&gt;fiddle</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. SECCIÓN: MATERIALES DE APOYO Y RECURSOS */}
      <section id="estudiante-recursos" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
              04
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Materiales de Apoyo y Recursos Curados
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-8">
            Herramientas oficiales en la nube, repositorios y tutoriales de referencia para garantizar el éxito de tu equipo.
          </p>

          <div className="space-y-6">
            {TECH_RESOURCES.map((group, gIdx) => (
              <div key={gIdx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>{group.category}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {group.items.map((item, iIdx) => (
                    <div key={iIdx} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 block w-fit mb-2">
                          {item.badge}
                        </span>
                        <h5 className="text-sm font-bold text-white mb-1.5">{item.name}</h5>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">{item.desc}</p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 hover:bg-cyan-950 text-cyan-300 border border-slate-700 hover:border-cyan-500/40 text-xs font-semibold transition-all"
                      >
                        <span>{item.actionLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. SECCIÓN: AUTOEVALUACIÓN Y PARES */}
      <section id="estudiante-feedback" className="py-16 md:py-20 border-b border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
              05
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Autoevaluación y Revisión por Pares (Peer Review)
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-8">
            Valida tu progreso antes de la entrega final y coevalúa los artefactos de otro grupo para fortalecer el aprendizaje crítico.
          </p>

          {/* Checklist */}
          <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-cyan-500/30 mb-12 shadow-xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Checklist de Calidad del Estudiante</h3>
                <p className="text-xs text-slate-400">Progreso guardado automáticamente en tu navegador.</p>
              </div>
              <span className="text-sm font-mono font-bold text-cyan-300 px-3 py-1 rounded-lg bg-cyan-950 border border-cyan-800">
                {progressPercent}% Completado
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {SELF_EVALUATION_ITEMS.map((item) => {
                const isChecked = !!checkedItems[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`cursor-pointer p-3.5 rounded-xl border transition-all flex items-start gap-3 select-none ${
                      isChecked
                        ? 'bg-cyan-950/40 border-cyan-500/50 text-white'
                        : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                      isChecked ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-600 bg-slate-900'
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className="text-xs sm:text-sm leading-relaxed">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formulario Peer Review */}
          <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-emerald-500/30 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Módulo de Revisión por Pares (Peer Review)</h3>
                <p className="text-xs text-slate-400">Genera tu informe de coevaluación para compartirlo con el grupo evaluado.</p>
              </div>
              <button
                onClick={handleCopyReview}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  copiedReview
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
                }`}
              >
                {copiedReview ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedReview ? '¡Copiado!' : 'Copiar Retroalimentación'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-xs sm:text-sm">
              <div>
                <label className="block font-mono text-slate-300 mb-1">Equipo a Evaluar:</label>
                <input
                  type="text"
                  value={peerData.reviewedTeam}
                  onChange={(e) => setPeerData({ ...peerData, reviewedTeam: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-300 mb-1">Evaluador (Tu Nombre y Rol):</label>
                <input
                  type="text"
                  value={peerData.reviewerName}
                  onChange={(e) => setPeerData({ ...peerData, reviewerName: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-mono text-emerald-400 mb-1">1. Fortaleza Detectada en el DER o Script:</label>
                <textarea
                  rows={2}
                  value={peerData.strength}
                  onChange={(e) => setPeerData({ ...peerData, strength: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block font-mono text-amber-400 mb-1">2. Área de Mejora o Riesgo de Integridad:</label>
                <textarea
                  rows={2}
                  value={peerData.areaToImprove}
                  onChange={(e) => setPeerData({ ...peerData, areaToImprove: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block font-mono text-cyan-400 mb-1">3. Sugerencia Técnica Concreta (Snippet T-SQL / Normalización):</label>
                <textarea
                  rows={2}
                  value={peerData.techSuggestion}
                  onChange={(e) => setPeerData({ ...peerData, techSuggestion: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. SECCIÓN: CONCLUSIÓN */}
      <section id="estudiante-conclusion" className="py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-mono font-bold text-sm">
              06
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Conclusión y Aprendizaje Metacognitivo
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-8">
            Reflexiona sobre las competencias técnicas y blandas adquiridas durante la resolución del caso empresarial.
          </p>

          <div className="space-y-3 mb-12">
            {REFLECTION_QUESTIONS.map((q, idx) => {
              const isOpen = openQuestion === idx;
              return (
                <div key={idx} className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                  <button
                    onClick={() => setOpenQuestion(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{q.question}</span>
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-cyan-100 bg-cyan-950/20 border-t border-slate-800">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-3">Próximos Pasos en SQL Server:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {NEXT_STEPS_TOPICS.map((topic, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <h4 className="text-xs sm:text-sm font-bold text-white mb-1">{topic.title}</h4>
                  <p className="text-xs text-slate-400">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
