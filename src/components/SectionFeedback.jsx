import React, { useState, useEffect } from 'react';
import { MessageSquareCheck, CheckCircle2, Copy, Check, Users, Flag, Sparkles, Send, ShieldAlert, Award, Lock, User, LogIn } from 'lucide-react';
import { SELF_EVALUATION_ITEMS, DOCENTE_CHECKPOINTS } from '../data/webquestData';

export default function SectionFeedback({ studentUser, onOpenLogin }) {
  // Self-evaluation checklist state
  const [checkedItems, setCheckedItems] = useState({
    item1: true,
    item2: true,
    item3: false,
    item4: false,
    item5: false,
    item6: false
  });

  // Load saved checklist for this student if logged in
  useEffect(() => {
    if (studentUser && studentUser.email) {
      const savedKey = `sql_webquest_checklist_${studentUser.email}`;
      const saved = localStorage.getItem(savedKey);
      if (saved) {
        try {
          setCheckedItems(JSON.parse(saved));
        } catch (e) {
          // ignore error
        }
      }
    }
  }, [studentUser]);

  // Peer review form state
  const [peerData, setPeerData] = useState({
    reviewedTeam: 'Equipo Alfa (Consultora DataTech)',
    reviewerName: studentUser ? `${studentUser.name} (${studentUser.role})` : '',
    strength: 'Excelente identificación de las entidades principales en el DER y separación clara de tablas maestras vs transaccionales.',
    areaToImprove: 'Notamos que la tabla DetallePedidos aún no tiene la restricción CHECK para validar que la cantidad sea mayor a cero.',
    techSuggestion: 'Recomendamos agregar: CONSTRAINT CK_Detalle_Cantidad CHECK (Cantidad > 0) y considerar ON DELETE CASCADE para evitar registros huérfanos al eliminar una cabecera de pedido de prueba.'
  });

  // Update reviewerName when student logs in
  useEffect(() => {
    if (studentUser) {
      setPeerData(prev => ({
        ...prev,
        reviewerName: `${studentUser.name} (${studentUser.role})`
      }));
    }
  }, [studentUser]);

  const [copiedReview, setCopiedReview] = useState(false);

  const toggleCheck = (id) => {
    if (!studentUser) {
      onOpenLogin();
      return;
    }
    setCheckedItems(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      if (studentUser && studentUser.email) {
        localStorage.setItem(`sql_webquest_checklist_${studentUser.email}`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / SELF_EVALUATION_ITEMS.length) * 100);

  const handleCopyReview = () => {
    if (!studentUser) {
      onOpenLogin();
      return;
    }
    const textToCopy = `=====================================================
RETROALIMENTACIÓN DE REVISIÓN POR PARES (PEER REVIEW)
MISIÓN SQL SERVER: ARQUITECTOS DE DATOS
=====================================================
• Equipo Evaluado: ${peerData.reviewedTeam}
• Evaluador: ${peerData.reviewerName || studentUser.name} (${studentUser.email})
• Rol en la Misión: ${studentUser.role}
• Fecha de Emisión: ${new Date().toLocaleDateString('es-ES')}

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

  return (
    <section id="retroalimentacion" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
            05
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Retroalimentación Formativa y Mejora Continua
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-8">
          La evaluación no es el fin del proceso, sino el motor de perfeccionamiento. Combina autoevaluación reflexiva, coevaluación entre pares y validaciones directas con el docente tutor.
        </p>

        {/* Student Session Verification Alert */}
        {!studentUser ? (
          <div className="mb-10 p-5 rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-amber-950/40 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Acceso Estudiantil Requerido</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                    Control de Evidencia
                  </span>
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Para interactuar con el checklist de autoevaluación y emitir retroalimentaciones válidas, debes identificarte con tu nombre y correo.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all shrink-0"
            >
              <LogIn className="w-4 h-4 text-slate-950" />
              <span>Iniciar Sesión de Estudiante</span>
            </button>
          </div>
        ) : (
          <div className="mb-10 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold">
                {studentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <span className="font-semibold text-white">{studentUser.name}</span>
                <span className="text-slate-400 text-xs ml-2">({studentUser.email})</span>
                <span className="ml-2 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  {studentUser.role}
                </span>
              </div>
            </div>
            <span className="text-emerald-400 text-xs font-mono hidden sm:inline">
              ✓ Checklist y Feedback Habilitados
            </span>
          </div>
        )}

        {/* 1. Self Evaluation Checklist with Progress Bar */}
        <div className="bg-slate-900/80 rounded-2xl p-6 sm:p-8 border border-cyan-500/30 shadow-xl mb-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-semibold tracking-wider uppercase mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Autoevaluación del Equipo</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Checklist de Control de Calidad Pre-Entrega
              </h3>
            </div>

            {/* Progress metric */}
            <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-800">
              <div className="text-right">
                <div className="text-xs text-slate-400 font-mono">Progreso validado</div>
                <div className="text-lg font-mono font-bold text-cyan-300">
                  {completedCount} de {SELF_EVALUATION_ITEMS.length} ({progressPercent}%)
                </div>
              </div>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Checklist items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SELF_EVALUATION_ITEMS.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all flex items-start gap-3.5 select-none ${
                    isChecked
                      ? 'bg-cyan-950/30 border-cyan-500/50 text-slate-100'
                      : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isChecked ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-600 bg-slate-900'
                  }`}>
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <span className="text-xs sm:text-sm leading-relaxed block">
                      {item.text}
                    </span>
                    {!studentUser && (
                      <span className="text-[10px] text-amber-400 font-mono mt-1 block">
                        (Clic para iniciar sesión y marcar)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {progressPercent === 100 && (
            <div className="mt-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-3 text-emerald-200 text-xs sm:text-sm animate-fadeIn">
              <Award className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong>¡Felicidades {studentUser?.name || 'Estudiante'}!</strong> Has completado el 100% de los criterios de autoevaluación. Su entrega está lista para el dictamen del docente.
              </span>
            </div>
          )}
        </div>

        {/* 2. Peer Review (Revisión por Pares) Interactive Form */}
        <div className="bg-slate-900/80 rounded-2xl p-6 sm:p-8 border border-emerald-500/30 shadow-xl mb-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase mb-1">
                <Users className="w-4 h-4" />
                <span>Coevaluación entre Grupos</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Módulo de Revisión por Pares (Peer Review)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Intercambien scripts y diagramas con otro equipo de consultores, redacten retroalimentación constructiva y compártanla en un clic.
              </p>
            </div>

            <button
              onClick={handleCopyReview}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 shrink-0 ${
                copiedReview
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25'
                  : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
              }`}
            >
              {copiedReview ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" />
                  <span>¡Retroalimentación Copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-emerald-400" />
                  <span>Copiar Retroalimentación</span>
                </>
              )}
            </button>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 font-semibold">
                Nombre del Equipo a Evaluar:
              </label>
              <input
                type="text"
                value={peerData.reviewedTeam}
                onChange={(e) => setPeerData({ ...peerData, reviewedTeam: e.target.value })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500"
                placeholder="Ej. Equipo Consultor Alfa..."
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 font-semibold">
                Estudiante Evaluador (Sesión Activa):
              </label>
              <input
                type="text"
                value={peerData.reviewerName}
                onClick={() => { if (!studentUser) onOpenLogin(); }}
                onChange={(e) => setPeerData({ ...peerData, reviewerName: e.target.value })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500"
                placeholder="Inicia sesión para auto-completar..."
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-emerald-400 mb-1.5 font-semibold">
                1. Fortaleza Técnica Detectada:
              </label>
              <textarea
                rows={2}
                value={peerData.strength}
                onClick={() => { if (!studentUser) onOpenLogin(); }}
                onChange={(e) => setPeerData({ ...peerData, strength: e.target.value })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
                placeholder="¿Qué aspecto del modelo o script destaca positivamente?"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1.5 font-semibold">
                2. Área de Oportunidad o Mejora:
              </label>
              <textarea
                rows={2}
                value={peerData.areaToImprove}
                onClick={() => { if (!studentUser) onOpenLogin(); }}
                onChange={(e) => setPeerData({ ...peerData, areaToImprove: e.target.value })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500"
                placeholder="¿Qué riesgo de redundancia o error de sintaxis encontraron?"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-cyan-400 mb-1.5 font-semibold">
                3. Sugerencia Técnica Concreta (Snippet / Normalización):
              </label>
              <textarea
                rows={3}
                value={peerData.techSuggestion}
                onClick={() => { if (!studentUser) onOpenLogin(); }}
                onChange={(e) => setPeerData({ ...peerData, techSuggestion: e.target.value })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-cyan-500"
                placeholder="Escribe la recomendación de código o constraint..."
              />
            </div>
          </div>
        </div>

        {/* 3. Docente Checkpoints Timeline */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-400">
              Validación Formativa con el Facilitador
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Checkpoints Obligatorios del Docente
            </h3>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl">
              Dos hitos intermedios para evitar desviaciones conceptuales y garantizar que ningún grupo llegue a la fecha límite con errores estructurales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOCENTE_CHECKPOINTS.map((cp, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800">
                    {cp.phase}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5" />
                    <span>{cp.status}</span>
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-2">
                  {cp.checkpoint}
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {cp.description}
                </p>

                <div className="space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-400">
                  <strong className="text-slate-300 block mb-1">Requisitos para el visto bueno:</strong>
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
        </div>

      </div>
    </section>
  );
}
