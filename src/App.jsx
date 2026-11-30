import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PublicLanding from './components/PublicLanding';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AuthModal from './components/AuthModal';
import StudentManualModal from './components/StudentManualModal';
import Footer from './components/Footer';

export default function App() {
  const [authUser, setAuthUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialRole, setAuthModalInitialRole] = useState('estudiante');
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Load auth user from localStorage upon mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('sql_webquest_auth');
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth);
        setAuthUser(parsed);
        setActiveSection(parsed.userType === 'docente' ? 'docente-rubrica' : 'estudiante-inicio');
      } catch (e) {
        console.error('Error parsing stored auth data', e);
      }
    }
  }, []);

  const handleLogin = (user) => {
    setAuthUser(user);
    const targetSection = user.userType === 'docente' ? 'docente-rubrica' : 'estudiante-inicio';
    setActiveSection(targetSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    localStorage.removeItem('sql_webquest_auth');
    setAuthUser(null);
    setActiveSection('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLogin = (role = 'estudiante') => {
    setAuthModalInitialRole(role);
    setIsAuthModalOpen(true);
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll spy to update active section in Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (!authUser) return;
      const sectionIds = authUser.userType === 'docente'
        ? ['docente-rubrica', 'docente-checkpoints', 'docente-equipo']
        : ['estudiante-inicio', 'estudiante-tarea', 'estudiante-proceso', 'estudiante-recursos', 'estudiante-feedback', 'estudiante-conclusion'];

      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [authUser]);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Dynamic Role-Based Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        authUser={authUser}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
        onOpenManual={() => setIsManualModalOpen(true)}
      />

      {/* Main Dynamic Landing Views */}
      <main className="flex-1">
        {!authUser ? (
          /* 1. Vista Pública de Entrada (Selección de Perfil) */
          <PublicLanding
            onSelectRole={handleOpenLogin}
            onOpenManual={() => setIsManualModalOpen(true)}
          />
        ) : authUser.userType === 'docente' ? (
          /* 2. Portal Exclusivo Docente / Facilitador */
          <TeacherDashboard
            authUser={authUser}
            onOpenManual={() => setIsManualModalOpen(true)}
          />
        ) : (
          /* 3. Portal Exclusivo Estudiante */
          <StudentDashboard
            authUser={authUser}
            onOpenManual={() => setIsManualModalOpen(true)}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onScrollTop={handleScrollTop} />

      {/* Auth / Role Switch Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        initialRole={authModalInitialRole}
      />

      {/* Student Comprehensive Manual Modal */}
      <StudentManualModal
        isOpen={isManualModalOpen}
        onClose={() => setIsManualModalOpen(false)}
      />
    </div>
  );
}
