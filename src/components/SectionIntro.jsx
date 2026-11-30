import React, { useState } from 'react';
import { Sparkles, AlertTriangle, ShieldCheck, TrendingUp, CheckCircle, Boxes, Layers, Code2, DatabaseZap, Users2, ChevronDown, HelpCircle, Briefcase } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../data/webquestData';

export default function SectionIntro() {
  const [activeObjective, setActiveObjective] = useState(1);

  const getObjectiveIcon = (iconName) => {
    switch(iconName) {
      case 'Boxes': return <Boxes className="w-5 h-5 text-cyan-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-purple-400" />;
      case 'DatabaseZap': return <DatabaseZap className="w-5 h-5 text-amber-400" />;
      case 'Users2': return <Users2 className="w-5 h-5 text-blue-400" />;
      default: return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="intro" className="py-16 md:py-24 border-b border-slate-800 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-sm">
            01
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Introducción: El Desafío Empresarial
          </h2>
        </div>
        <p className="text-slate-400 text-base max-w-3xl mb-12">
          Un escenario real donde la teoría de bases de datos se encuentra con las exigencias del mercado corporativo y el estándar de Microsoft SQL Server.
        </p>

        {/* Narrative / Context Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              <Briefcase className="w-4 h-4" />
              <span>Escenario de Consultoría de TI</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              La Crisis de Datos de <span className="text-cyan-300">NovaLogistics Corp</span>
            </h3>

            <p className="text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">
              Imagina que tu equipo ha sido contratado por <strong className="text-white">NovaLogistics Corp</strong>, una empresa de suministros tecnológicos que experimentó un crecimiento exponencial del 300% en el último año. Sin embargo, su operación interna sigue dependiendo de decenas de archivos de Excel dispersos entre departamentos.
            </p>

            {/* Pain points comparison */}
            <div className="space-y-3 my-6">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-950/30 border border-red-900/40 text-red-200 text-xs sm:text-sm">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-red-300 block mb-0.5">El Problema Crítico:</strong>
                  Pedidos duplicados, clientes con direcciones contradictorias, productos vendidos que ya no existían en almacén y reportes financieros que tardaban 3 días en cuadrarse debido a fórmulas rotas.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-900/40 text-emerald-200 text-xs sm:text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-300 block mb-0.5">La Misión de su Equipo:</strong>
                  Migrar y estructurar toda la información a una arquitectura relacional sólida bajo <strong className="text-white">Microsoft SQL Server</strong>, normalizada hasta la 3ra Forma Normal (3FN), con llaves primarias, foráneas, restricciones de negocio y consultas de alto rendimiento.
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm italic">
              "En la industria moderna de TI, quien no sabe modelar datos estructurados termina construyendo software frágil que colapsa ante la primera actualización."
            </p>
          </div>

          {/* Why SQL Server Matters */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-slate-900 to-slate-900/90 rounded-2xl p-6 sm:p-8 border border-cyan-500/20 shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3">
                <TrendingUp className="w-4 h-4" />
                <span>Relevancia en el Mundo Laboral</span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
                ¿Por qué Microsoft SQL Server?
              </h4>

              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                SQL Server es uno de los motores relacionales más demandados en el sector bancario, gubernamental, salud y logística global por su garantía de confiabilidad empresarial:
              </p>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Cumplimiento ACID Estricto:</strong> Atomicidad, Consistencia, Aislamiento y Durabilidad garantizan transacciones financieras sin errores.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Potencia de Transact-SQL (T-SQL):</strong> Extensiones procedimentales, manejo de errores sofisticado con TRY...CATCH y triggers avanzados.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Alta Demanda Salarial:</strong> Los perfiles de Database Administrator (DBA), Data Engineer y Data Architect encabezan las ofertas mejor remuneradas en TI.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Ecosistema Cloud Híbrido:</strong> Migración nativa hacia Azure SQL Database, Power BI y arquitecturas analíticas modernas.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">Estándar ISO/IEC SQL</span>
              <span className="text-xs px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-medium">Enterprise Grade</span>
            </div>
          </div>
        </div>

        {/* Learning Objectives Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                Alineación Curricular en Didáctica de la Informática
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Objetivos de Aprendizaje (Medibles y Prácticos)
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Haz clic en cada objetivo para examinar su competencia clave
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {LEARNING_OBJECTIVES.map((obj) => {
              const isSelected = activeObjective === obj.id;
              return (
                <div
                  key={obj.id}
                  onClick={() => setActiveObjective(obj.id)}
                  className={`cursor-pointer rounded-xl p-5 transition-all duration-300 border flex flex-col justify-between text-left ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500/80 shadow-lg shadow-cyan-950/60 ring-1 ring-cyan-500/50'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        OBJ-0{obj.id}
                      </span>
                      {getObjectiveIcon(obj.icon)}
                    </div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 mb-2">
                      {obj.tag}
                    </span>
                    <h4 className={`text-sm font-bold mb-2 ${isSelected ? 'text-cyan-300' : 'text-white'}`}>
                      {obj.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2 line-clamp-4">
                    {obj.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Detailed view of active objective */}
          {activeObjective && (
            <div className="mt-4 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between text-xs sm:text-sm text-cyan-200">
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 rounded bg-cyan-900/60 text-cyan-300 font-mono font-bold">
                  Competencia {activeObjective}:
                </span>
                <span>{LEARNING_OBJECTIVES.find(o => o.id === activeObjective)?.description}</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
