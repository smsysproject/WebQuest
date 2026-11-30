import React, { useState, useEffect } from 'react';
import { Database, Menu, X, ArrowRight, Shield, Award, Sparkles, Terminal, User, BookOpen, LogOut, CheckCircle, GraduationCap, School, RefreshCw } from 'lucide-react';
import { STUDENT_SECTIONS, TEACHER_SECTIONS } from '../data/webquestData';

export default function Navbar({ 
  activeSection, 
  onNavigate, 
  authUser, 
  onOpenLogin, 
  onLogout, 
  onOpenManual 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const navSections = authUser?.userType === 'docente' 
    ? TEACHER_SECTIONS 
    : authUser?.userType === 'estudiante' 
      ? STUDENT_SECTIONS 
      : [];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#090d16]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-950/40' : 'bg-[#090d16]/75 backdrop-blur-sm border-b border-slate-800'
    }`}>
      {/* Scroll progress bar */}
      <div 
        className="h-[2px] bg-gradient-to-r from-cyan-500 via-emerald-400 to-cyan-400 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo and title */}
          <button 
            onClick={() => handleNavClick(authUser?.userType === 'docente' ? 'docente-rubrica' : authUser?.userType === 'estudiante' ? 'estudiante-inicio' : 'top')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className={`relative p-2.5 rounded-xl border shadow-inner transition-colors ${
              authUser?.userType === 'docente'
                ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-emerald-500/40 group-hover:border-emerald-400'
                : 'bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 border-cyan-500/40 group-hover:border-cyan-400'
            }`}>
              <Database className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                authUser?.userType === 'docente' ? 'text-emerald-400' : 'text-cyan-400'
              }`} />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${
                  authUser?.userType === 'docente'
                    ? 'text-emerald-300 bg-emerald-950/80 border-emerald-500/40'
                    : 'text-cyan-300 bg-cyan-950/80 border-cyan-500/40'
                }`}>
                  {authUser?.userType === 'docente' ? 'Panel Docente' : authUser?.userType === 'estudiante' ? 'Portal Estudiante' : 'WebQuest'}
                </span>
                <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                  SQL Server 2022
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                Misión SQL Server
                <span className="text-slate-400 font-light hidden lg:inline">| Arquitectos de Datos</span>
              </h1>
            </div>
          </button>

          {/* Role-based Desktop Navigation Links */}
          {navSections.length > 0 && (
            <nav className="hidden xl:flex items-center gap-1">
              {navSections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 relative ${
                      isActive 
                        ? authUser?.userType === 'docente'
                          ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-500/50 shadow-sm shadow-emerald-500/20'
                          : 'text-cyan-300 bg-cyan-950/80 border border-cyan-500/50 shadow-sm shadow-cyan-500/20' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {section.shortLabel}
                    {isActive && (
                      <span className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full ${
                        authUser?.userType === 'docente'
                          ? 'bg-gradient-to-r from-emerald-400 to-teal-400'
                          : 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                      }`} />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Student Manual Quick Button */}
            <button
              onClick={onOpenManual}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-cyan-500/40 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Manual</span>
            </button>

            {/* Authenticated User Badge & Switch Role Button */}
            {authUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs ${
                  authUser.userType === 'docente'
                    ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
                    : 'bg-cyan-950/70 border-cyan-500/40 text-cyan-200'
                }`}>
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                    authUser.userType === 'docente'
                      ? 'bg-emerald-500/30 text-emerald-300'
                      : 'bg-cyan-500/30 text-cyan-300'
                  }`}>
                    {authUser.userType === 'docente' ? (
                      <School className="w-3.5 h-3.5" />
                    ) : (
                      <GraduationCap className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-bold text-white block max-w-[110px] truncate">
                      {authUser.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] font-mono opacity-80 block truncate max-w-[120px]">
                      {authUser.userType === 'docente' ? 'Docente / Facilitador' : authUser.teamRole}
                    </span>
                  </div>
                </div>

                {/* Switch Role / Logout button */}
                <button
                  onClick={onLogout}
                  title="Cambiar de rol o cerrar sesión"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden md:inline">Cambiar Rol</span>
                </button>
              </div>
            ) : (
              /* Public / Unauthenticated options */
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenLogin('estudiante')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 transition-colors"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Estudiante</span>
                </button>
                <button
                  onClick={() => onOpenLogin('docente')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 transition-colors"
                >
                  <School className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Docente</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-cyan-500/20 bg-[#090d16]/98 backdrop-blur-xl px-4 pt-3 pb-6 animate-fadeIn">
          {/* User Status in Mobile */}
          {authUser ? (
            <div className={`flex items-center justify-between p-3.5 rounded-2xl border mb-4 ${
              authUser.userType === 'docente'
                ? 'bg-emerald-950/60 border-emerald-500/40'
                : 'bg-cyan-950/60 border-cyan-500/40'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                  {authUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{authUser.name}</div>
                  <div className="text-xs text-slate-400">{authUser.email} • {authUser.userType === 'docente' ? 'Docente' : authUser.teamRole}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Salir</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin('estudiante');
                }}
                className="py-2.5 rounded-xl bg-cyan-600 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Soy Estudiante</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin('docente');
                }}
                className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <School className="w-4 h-4" />
                <span>Soy Docente</span>
              </button>
            </div>
          )}

          {/* Navigation Links for Active Role */}
          {navSections.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
              {navSections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-sm rounded-xl text-left transition-all ${
                      isActive
                        ? authUser?.userType === 'docente'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 font-semibold'
                          : 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/50 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/70'
                    }`}
                  >
                    <span>{section.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400" />}
                  </button>
                );
              })}
            </div>
          )}

          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenManual();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 text-sm font-semibold"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Ver Manual del Estudiante</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
