import React from 'react';
import { Database, GraduationCap, School, ShieldCheck, Terminal, Layers, Users, Sparkles, BookOpen, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { LEARNING_OBJECTIVES, TEAM_MEMBERS } from '../data/webquestData';

export default function PublicLanding({ onSelectRole, onOpenManual }) {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-cyan-600/15 via-emerald-600/10 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-600/10 blur-[120px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0f_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-6 shadow-sm shadow-cyan-950">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>WebQuest de Didáctica de la Informática</span>
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            <span className="font-semibold text-white">Grupo 8 • Didáctica II</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
            Misión SQL Server: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Arquitectos de Datos
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-10 max-w-3xl mx-auto">
            Plataforma interactiva de aprendizaje basado en proyectos. Selecciona tu perfil de usuario para ingresar al entorno de ejecución de la misión o al panel de evaluación docente.
          </p>

          {/* TWO PRIMARY ROLE ENTRY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-14 text-left">
            {/* Tarjeta Estudiante */}
            <div 
              onClick={() => onSelectRole('estudiante')}
              className="cursor-pointer group relative p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-cyan-500/40 hover:border-cyan-400 shadow-xl shadow-cyan-950/40 hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700">
                  Portal Estudiantes
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                Ingresar como Estudiante
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Asume uno de los 3 roles colaborativos, sigue las 4 fases de la misión en NovaLogistics Corp, copia scripts T-SQL y completa tu autoevaluación.
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
                <span>Acceder a la Misión</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Tarjeta Docente */}
            <div 
              onClick={() => onSelectRole('docente')}
              className="cursor-pointer group relative p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-emerald-500/40 hover:border-emerald-400 shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                  <School className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700">
                  Portal Docentes
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                Ingresar como Docente / Facilitador
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Evalúa con la rúbrica interactiva automatizada sobre 100 puntos, exporta notas, supervisa los Checkpoints 1 y 2, y audita las evidencias del equipo.
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                <span>Acceder al Panel Docente</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Quick Manual Button */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onOpenManual}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Ver Manual Integral de la Misión</span>
            </button>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-12 border-y border-slate-800/80 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
              <Database className="w-5 h-5 text-cyan-400 mb-2" />
              <h4 className="text-sm font-bold text-white">Bases de Datos</h4>
              <p className="text-xs text-slate-400 mt-1">Microsoft SQL Server 2022 con restricciones de integridad.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
              <Layers className="w-5 h-5 text-emerald-400 mb-2" />
              <h4 className="text-sm font-bold text-white">Normalización 3FN</h4>
              <p className="text-xs text-slate-400 mt-1">Eliminación sistemática de dependencias parciales y transitivas.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
              <Users className="w-5 h-5 text-purple-400 mb-2" />
              <h4 className="text-sm font-bold text-white">Trabajo en Equipo</h4>
              <p className="text-xs text-slate-400 mt-1">Arquitecto de Datos, Desarrollador T-SQL y Auditor QA.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
              <ShieldCheck className="w-5 h-5 text-amber-400 mb-2" />
              <h4 className="text-sm font-bold text-white">Rúbrica de 100 Pts</h4>
              <p className="text-xs text-slate-400 mt-1">Cálculo dinámico en vivo con exportación estructurada.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Authors credits preview */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
          Diseño Didáctico y Tecnológico • Didáctica de la Informática II
        </span>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-4 text-xs sm:text-sm text-slate-300">
          {TEAM_MEMBERS.map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <strong className="text-white">{m.name}</strong>
              <span className="text-slate-400">({m.focus.split(' ')[0]} {m.focus.split(' ')[1] || ''})</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
