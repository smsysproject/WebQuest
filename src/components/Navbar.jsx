import React, { useState, useEffect } from 'react';
import { Database, Menu, X, ArrowRight, Shield, Award, Sparkles, Terminal, User, BookOpen, LogOut, CheckCircle } from 'lucide-react';
import { WEBQUEST_SECTIONS } from '../data/webquestData';

export default function Navbar({ activeSection, onNavigate, studentUser, onOpenLogin, onLogout, onOpenManual }) {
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

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#090d16]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-950/40' : 'bg-[#090d16]/70 backdrop-blur-sm border-b border-slate-800'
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
            onClick={() => handleNavClick('intro')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 border border-cyan-500/40 group-hover:border-cyan-400 transition-colors shadow-inner">
              <Database className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
                  WebQuest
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

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {WEBQUEST_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 relative ${
                    isActive 
                      ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-500/50 shadow-sm shadow-cyan-500/20' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {section.shortLabel}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Actions (Manual & Student Login) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Student Manual Button */}
            <button
              onClick={onOpenManual}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-cyan-500/40 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Manual del Estudiante</span>
            </button>

            {/* Student Auth Button / Pill */}
            {studentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-xs">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-[10px]">
                    {studentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <span className="font-semibold text-white truncate max-w-[100px] block leading-none">
                      {studentUser.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-cyan-400 font-mono leading-none">
                      {studentUser.role.split(' ')[0]}
                    </span>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  title="Cerrar sesión de estudiante"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20 transition-all"
              >
                <User className="w-3.5 h-3.5" />
                <span>Identificarse / Iniciar Sesión</span>
              </button>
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-cyan-500/20 bg-[#090d16]/98 backdrop-blur-xl px-4 pt-3 pb-6 animate-fadeIn">
          {/* Mobile Student Status Banner */}
          <div className="mb-4 pb-3 border-b border-slate-800">
            {studentUser ? (
              <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/40">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm">
                    {studentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{studentUser.name}</div>
                    <div className="text-xs text-slate-400">{studentUser.email}</div>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-lg bg-red-950/40 text-red-400 border border-red-900/40 text-xs"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <User className="w-4 h-4" />
                <span>Iniciar Sesión de Estudiante</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {WEBQUEST_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-sm rounded-lg text-left transition-all ${
                    isActive
                      ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/50 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>{section.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400" />}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenManual();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-sm font-semibold"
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
