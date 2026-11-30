import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, CheckCircle, X, AlertCircle, GraduationCap, School, ChevronRight, Sparkles } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLogin, initialRole = 'estudiante' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState('estudiante'); // 'estudiante' | 'docente'
  const [teamRole, setTeamRole] = useState('Arquitecto de Datos');
  const [error, setError] = useState('');

  // Update userType when initialRole changes upon opening
  useEffect(() => {
    if (initialRole) {
      setUserType(initialRole);
    }
  }, [initialRole, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    const authData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      userType, // 'estudiante' or 'docente'
      teamRole: userType === 'estudiante' ? teamRole : 'Facilitador Docente',
      loggedAt: new Date().toISOString()
    };

    localStorage.setItem('sql_webquest_auth', JSON.stringify(authData));
    onLogin(authData);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-[#0d1322] border border-cyan-500/40 rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden max-h-[95vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 border border-cyan-500/30 text-cyan-400 mb-3 shadow-inner">
            <Sparkles className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight">
            Acceso a la Misión SQL Server
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Selecciona tu rol para acceder a tu panel personalizado de trabajo o evaluación.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 1. Selector de Tipo de Usuario (Tarjetas visuales) */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
              Paso 1: Selecciona tu Perfil
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Opción Estudiante */}
              <button
                type="button"
                onClick={() => setUserType('estudiante')}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 relative ${
                  userType === 'estudiante'
                    ? 'bg-cyan-950/80 border-cyan-500 shadow-lg shadow-cyan-950/60 ring-2 ring-cyan-500/40'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl ${userType === 'estudiante' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  {userType === 'estudiante' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  )}
                </div>
                <h4 className={`text-sm font-bold ${userType === 'estudiante' ? 'text-white' : 'text-slate-300'}`}>
                  Estudiante
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  Misión práctica, código T-SQL y autoevaluación.
                </p>
              </button>

              {/* Opción Docente */}
              <button
                type="button"
                onClick={() => setUserType('docente')}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 relative ${
                  userType === 'docente'
                    ? 'bg-emerald-950/80 border-emerald-500 shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-500/40'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl ${userType === 'docente' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                    <School className="w-5 h-5" />
                  </div>
                  {userType === 'docente' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </div>
                <h4 className={`text-sm font-bold ${userType === 'docente' ? 'text-white' : 'text-slate-300'}`}>
                  Docente
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  Rúbrica interactiva (100 pts) y auditoría de checkpoints.
                </p>
              </button>
            </div>
          </div>

          {/* Sub-selector de Rol de Equipo para Estudiantes */}
          {userType === 'estudiante' && (
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 animate-fadeIn">
              <label className="block text-xs font-mono font-semibold text-cyan-300 mb-2 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Rol en el Equipo de Consultoría:</span>
              </label>
              <select
                value={teamRole}
                onChange={(e) => setTeamRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-cyan-500/40 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
              >
                <option value="Arquitecto de Datos">Arquitecto de Datos (Modelador DER & Normalización 3FN)</option>
                <option value="Desarrollador T-SQL">Desarrollador T-SQL (Scripts DDL/DML, Constraints & JOIN)</option>
                <option value="Analista de QA y Documentación">Analista de QA y Documentación (Pruebas & Informe)</option>
              </select>
            </div>
          )}

          {/* Datos Personales */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span>Nombre Completo:</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={userType === 'estudiante' ? "Ej. María Santos Rodríguez" : "Ej. Prof. Danny Rodríguez"}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>Correo Electrónico (Institucional o Personal):</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@universidad.edu.do"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
          </div>

          {/* Botón de Enviar */}
          <div className="pt-2">
            <button
              type="submit"
              className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                userType === 'docente'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-emerald-500/25'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>
                {userType === 'docente' ? 'Entrar al Panel del Docente' : 'Entrar como Estudiante a la Misión'}
              </span>
            </button>
          </div>
        </form>

        <p className="text-[11px] text-slate-500 text-center mt-4">
          Sesión persistida automáticamente. Podrás alternar entre rol de Estudiante y Docente en cualquier momento.
        </p>
      </div>
    </div>
  );
}
