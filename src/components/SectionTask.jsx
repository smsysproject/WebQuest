import React, { useState } from 'react';
import { Target, CheckCircle2, FileCode, FileText, Network, Cpu, Terminal, ShieldCheck, ArrowRight, Layers, ExternalLink } from 'lucide-react';
import { TEAM_ROLES } from '../data/webquestData';

export default function SectionTask() {
  const [selectedRole, setSelectedRole] = useState(TEAM_ROLES[0].id);

  const getRoleIcon = (iconName) => {
    switch(iconName) {
      case 'Cpu': return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'Terminal': return <Terminal className="w-6 h-6 text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-purple-400" />;
      default: return <Cpu className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="tarea" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
            02
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            La Tarea: Entregables y Roles de Consultoría
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-12">
          Una encomienda profesional con entregables tangibles, medibles y rigurosos. No se evalúa solo el resultado individual, sino la sinergia y coherencia del equipo.
        </p>

        {/* Deliverables Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 mb-16 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                Paquete de Entrega Final Obligatorio
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                El Producto Final de Consultoría
              </h3>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold">
              Evaluado sobre 100 Puntos
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Deliverable 1 */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 hover:border-cyan-500/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <Network className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2">1. Diagrama DER Completo</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                Diagrama Entidad-Relación formal en notación Crow's Foot creado en Draw.io o dbdiagram.io, reflejando entidades, cardinalidades exactas y justificación de 3FN.
              </p>
              <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                Formato: .PNG HD / .PDF
              </span>
            </div>

            {/* Deliverable 2 */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 hover:border-emerald-500/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                <FileCode className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2">2. Script T-SQL Ejecutable</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                Script `.sql` sin errores con DDL de base de datos y tablas, llaves PK/FK, restricciones CHECK/DEFAULT, población de datos con INSERT y consultas analíticas con JOIN.
              </p>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Formato: .sql ejecutable
              </span>
            </div>

            {/* Deliverable 3 */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 hover:border-purple-500/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2">3. Informe Técnico y Bitácora</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                Documento de consultoría que incluye portada formal, matriz de normalización paso a paso, diccionario de datos, casos de prueba de integridad y evidencias de equipo.
              </p>
              <span className="text-[11px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                Formato: Google Docs / PDF
              </span>
            </div>
          </div>
        </div>

        {/* Roles Section */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Estructura de Trabajo Cooperativo
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Roles Colaborativos Obligatorios (3 Integrantes)
            </h3>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl">
              Cada integrante debe asumir el liderazgo de un rol específico, garantizando que todas las piezas de la solución encajen a la perfección.
            </p>
          </div>

          {/* Role selector tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_ROLES.map((role) => {
              const isSelected = selectedRole === role.id;
              return (
                <div
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border flex flex-col justify-between ${
                    isSelected
                      ? `bg-slate-900 ${role.borderColor} shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/40`
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                  }`}
                >
                  <div>
                    {/* Role header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                        {getRoleIcon(role.icon)}
                      </div>
                      <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${role.badgeBg}`}>
                        Rol Activo
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-1">
                      {role.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mb-4">
                      {role.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                      {role.description}
                    </p>

                    {/* Responsibilities list */}
                    <div className="mb-6">
                      <h5 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Responsabilidades Clave:</span>
                      </h5>
                      <ul className="space-y-2 text-xs text-slate-400">
                        {role.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-cyan-400 font-mono text-[11px] mt-0.5">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tools & Deliverables */}
                  <div className="pt-4 border-t border-slate-800 mt-4">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {role.tools.map((tool, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      <strong className="text-slate-300">Entregable principal:</strong> {role.deliverables[0]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
