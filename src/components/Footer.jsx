import React from 'react';
import { Database, Heart, Shield, ArrowUp } from 'lucide-react';

export default function Footer({ onScrollTop }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070b14] py-12 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-sm sm:text-base">
                WebQuest: Misión SQL Server | Arquitectos de Datos
              </div>
              <p className="text-xs text-slate-400">
                Didáctica de la Informática • Posgrado en Habilitación Docente
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onScrollTop}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Volver Arriba</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Creado por <strong className="text-slate-300">Danny Rodríguez, Luis David Gil y Jean Carlos Mercedes</strong>.
          </div>
          <div className="font-mono text-slate-400">
            Listo para compilar con <code className="text-cyan-400">npm run build</code> y desplegar en Firebase Hosting.
          </div>
        </div>
      </div>
    </footer>
  );
}
