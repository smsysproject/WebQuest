import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionIntro from './components/SectionIntro';
import SectionTask from './components/SectionTask';
import SectionProcess from './components/SectionProcess';
import SectionEvaluation from './components/SectionEvaluation';
import SectionFeedback from './components/SectionFeedback';
import SectionConclusion from './components/SectionConclusion';
import SectionTeam from './components/SectionTeam';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import StudentManualModal from './components/StudentManualModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [studentUser, setStudentUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);

  // Initialize student from localStorage
  useEffect(() => {
    const savedStudent = localStorage.getItem('sql_webquest_student');
    if (savedStudent) {
      try {
        setStudentUser(JSON.parse(savedStudent));
      } catch (e) {
        console.error('Error parsing stored student data', e);
      }
    }
  }, []);

  const handleLogin = (user) => {
    setStudentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('sql_webquest_student');
    setStudentUser(null);
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['intro', 'tarea', 'proceso', 'evaluacion', 'retroalimentacion', 'conclusion', 'equipo'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('intro');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Sticky Top Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={scrollToSection}
        studentUser={studentUser}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
        onOpenManual={() => setIsManualModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero 
          onStartMission={() => scrollToSection('intro')}
          onGoToRubric={() => scrollToSection('evaluacion')}
          onOpenManual={() => setIsManualModalOpen(true)}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          studentUser={studentUser}
        />

        {/* 1. Introducción */}
        <SectionIntro />

        {/* 2. Tarea */}
        <SectionTask />

        {/* 3. Proceso y Recursos Tecnológicos */}
        <SectionProcess />

        {/* 4. Evaluación (Rúbrica Interactiva) */}
        <SectionEvaluation />

        {/* 5. Retroalimentación y Mejora Continua */}
        <SectionFeedback 
          studentUser={studentUser}
          onOpenLogin={() => setIsLoginModalOpen(true)}
        />

        {/* 6. Conclusión */}
        <SectionConclusion />

        {/* 7. Equipo y Evidencias Colaborativas */}
        <SectionTeam />
      </main>

      {/* Footer */}
      <Footer onScrollTop={handleScrollTop} />

      {/* Student Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      {/* Student Comprehensive Manual Modal */}
      <StudentManualModal
        isOpen={isManualModalOpen}
        onClose={() => setIsManualModalOpen(false)}
      />
    </div>
  );
}
