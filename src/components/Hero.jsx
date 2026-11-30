import React from 'react';
import { Database, ShieldCheck, Terminal, ArrowDown, ChevronRight, Layers, Users, Sparkles, CheckCircle2, BookOpen, User } from 'lucide-react';

export default function Hero({ onStartMission, onGoToRubric, onOpenManual, onOpenLogin, studentUser }) {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden border-b border-slate-800">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/15 via-emerald-600/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-5 right-10 w-80 h-80 bg-emerald-600/10 blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0f_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Mission badge & Student indicator */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium shadow-sm shadow-cyan-950">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>WebQuest de Didáctica de la Informática</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span className="font-semibold text-white">Nivel Superior / Técnico</span>
            </div>

            {studentUser && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Estudiante: {studentUser.name.split(' ')[0]} ({studentUser.role.split(' ')[0]})</span>
              </div>
            )}
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Misión SQL Server: <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Arquitectos de Datos
            </span>
          </h1>

          {/* Subtitle / Pitch */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-8 max-w-3xl mx-auto">
            Asuman el rol de un equipo de consultoría élite en TI. Su misión es rescatar la infraestructura de datos de una corporación, transformando hojas de cálculo vulnerables y redundantes en una base de datos relacional de nivel empresarial en <strong className="text-cyan-300 font-semibold">Microsoft SQL Server</strong>.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
            <button
              onClick={onStartMission}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Comenzar la Misión</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenManual}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-semibold text-sm sm:text-base transition-all"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Manual Completo</span>
            </button>

            <button
              onClick={onGoToRubric}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-600 font-semibold text-sm sm:text-base transition-all"
            >
              <span>Rúbrica Interactiva</span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">100 pts</span>
            </button>

            {!studentUser && (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:border-amber-400 font-semibold text-sm sm:text-base transition-all"
              >
                <User className="w-4 h-4 text-amber-400" />
                <span>Identificarse</span>
              </button>
            )}
          </div>

          {/* Quick Metrics / Mission Pillars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left">
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-cyan-400 mb-1">
                <Database className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Metodología</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-white">WebQuest Activo</p>
              <p className="text-xs text-slate-400 mt-0.5">Aprendizaje Basado en Proyectos</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-emerald-400 mb-1">
                <Layers className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Estándar</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-white">3ra Forma Normal</p>
              <p className="text-xs text-slate-400 mt-0.5">Zero redundancias críticas</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-purple-400 mb-1">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Tecnología</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-white">Transact-SQL</p>
              <p className="text-xs text-slate-400 mt-0.5">DDL, DML, Constraints & JOINs</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <Users className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Modalidad</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-white">3 Roles en Equipo</p>
              <p className="text-xs text-slate-400 mt-0.5">Arquitecto, Dev T-SQL y QA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
