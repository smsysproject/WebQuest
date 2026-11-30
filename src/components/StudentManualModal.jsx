import React, { useState } from 'react';
import { BookOpen, X, Download, Copy, Check, ExternalLink, ChevronRight, CheckCircle2, Shield, Users, Terminal, Database } from 'lucide-react';

export default function StudentManualModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('escenario');
  const [copiedManual, setCopiedManual] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    // Triggers download of MANUAL_DEL_ESTUDIANTE.md
    const element = document.createElement("a");
    const file = new Blob([document.getElementById('manual-content-text')?.innerText || 'Manual del Estudiante'], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = "MANUAL_DEL_ESTUDIANTE_MISION_SQL.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-5xl h-[90vh] bg-[#0c1220] border border-cyan-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#090d16]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Documento Didáctico Oficial
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">SQL Server 2022</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Manual Integral del Estudiante: Misión SQL Server
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
              title="Descargar archivo Markdown"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Descargar Manual (.md)</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 px-6 py-2.5 bg-slate-900/60 border-b border-slate-800 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('escenario')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === 'escenario' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            1. Escenario y Caso Real
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === 'roles' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            2. Guía de los 3 Roles
          </button>
          <button
            onClick={() => setActiveTab('fases')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === 'fases' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            3. Fases y Normalización (3FN)
          </button>
          <button
            onClick={() => setActiveTab('entregables')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === 'entregables' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            4. Entregables y GitHub
          </button>
          <button
            onClick={() => setActiveTab('evaluacion')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeTab === 'evaluacion' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            5. Rúbrica y Checkpoints
          </button>
        </div>

        {/* Content Body */}
        <div id="manual-content-text" className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-300 leading-relaxed font-sans select-text">
          {activeTab === 'escenario' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h4 className="text-xl font-bold text-white mb-2">
                  1. Contexto Empresarial: NovaLogistics Corp
                </h4>
                <p className="text-slate-300">
                  La compañía ha crecido un 300% en volumen comercial, pero todas sus operaciones siguen registrándose en hojas de cálculo aisladas. Esta falta de arquitectura relacional genera:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                  <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-900/40 text-red-200 text-xs">
                    <strong className="block text-red-300 mb-1">Vulnerabilidades de Excel:</strong>
                    Registros duplicados, clientes con correos contradictorios y falta de claves foráneas que permitan impedir registros huérfanos.
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-900/40 text-emerald-200 text-xs">
                    <strong className="block text-emerald-300 mb-1">Solución en SQL Server:</strong>
                    Cumplimiento transaccional ACID, normalización hasta 3FN, llaves primarias, llaves foráneas y constraints CHECK de negocio.
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-bold text-white mb-2">Comité Docente de Supervisión:</h5>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li>• <strong className="text-cyan-300">Danny Rodríguez:</strong> Especialista en Arquitectura de Datos y Normalización.</li>
                  <li>• <strong className="text-emerald-300">Luis David Gil:</strong> Especialista en Aseguramiento de Calidad y Didáctica Tecnológica.</li>
                  <li>• <strong className="text-purple-300">Jean Carlos Mercedes:</strong> Especialista en Desarrollo Transact-SQL y Bases de Datos.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-xl font-bold text-white mb-2">
                2. Distribución y Responsabilidades de los 3 Roles
              </h4>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30">
                  <h5 className="font-bold text-cyan-300 mb-1 flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>Rol 1: Arquitecto de Datos (Modelador DER y Normalización)</span>
                  </h5>
                  <p className="text-xs text-slate-300 mb-2">
                    Responsable del modelo conceptual y lógico en Draw.io con notación pata de gallo (Crow's Foot). Identifica entidades, atributos, llaves candidatas y redacta el Diccionario de Datos.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
                  <h5 className="font-bold text-emerald-300 mb-1 flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>Rol 2: Desarrollador Transact-SQL (Programador DDL/DML)</span>
                  </h5>
                  <p className="text-xs text-slate-300 mb-2">
                    Convierte el diseño en código T-SQL ejecutable. Construye las sentencias `CREATE TABLE`, aplica `PRIMARY KEY`, `FOREIGN KEY` con `ON UPDATE CASCADE`, restricciones `CHECK` y escribe consultas `JOIN` complejas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30">
                  <h5 className="font-bold text-purple-300 mb-1 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    <span>Rol 3: Analista de QA y Documentación (Auditor de Calidad)</span>
                  </h5>
                  <p className="text-xs text-slate-300 mb-2">
                    Diseña y ejecuta pruebas destructivas (verificar que las llaves foráneas rechacen registros huérfanos). Redacta el Informe Técnico Final de Consultoría y gestiona Trello y GitHub.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fases' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-xl font-bold text-white mb-2">
                3. Guía Paso a Paso de Normalización (1FN, 2FN, 3FN)
              </h4>
              
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-cyan-400 block mb-1">Primera Forma Normal (1FN):</strong>
                  Atomicidad estricta. Todo atributo debe contener un solo valor por registro (eliminar listas o arrays dentro de una celda) y definir una llave primaria única.
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-emerald-400 block mb-1">Segunda Forma Normal (2FN):</strong>
                  Cumplir 1FN y eliminar dependencias parciales. Ningún campo que no sea clave debe depender solo de una parte de una clave primaria compuesta (aplica principalmente en tablas intermedias como DetallePedidos).
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-purple-400 block mb-1">Tercera Forma Normal (3FN):</strong>
                  Cumplir 2FN y erradicar dependencias transitivas. Ningún campo no clave debe depender de otro atributo no clave. El nombre de la categoría debe residir en `Categorias`, nunca duplicado en `Productos`.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'entregables' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-xl font-bold text-white mb-2">
                4. Especificación de Entregables y GitHub
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm">
                Cada equipo debe entregar un paquete integrado compuesto por:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>• <strong className="text-white">1. Diagrama DER (.PNG / .PDF):</strong> Elaborado en Draw.io o dbdiagram.io con notación Crow's Foot.</li>
                <li>• <strong className="text-white">2. Script T-SQL (.sql):</strong> Archivo ejecutable con creación de base de datos, tablas, llaves, constraints, datos e instrucciones SELECT con INNER y LEFT JOIN.</li>
                <li>• <strong className="text-white">3. Informe Técnico:</strong> Portada ejecutiva, diccionario de datos, casos de prueba de QA y enlaces a evidencias.</li>
              </ul>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300">
                <div className="text-cyan-400 font-bold mb-2">Estructura del Repositorio Git recomendada:</div>
                <pre>{`├── README.md
├── docs/ (Diagrama_DER.png, Diccionario_Datos.pdf, Informe_Final.pdf)
├── sql/  (01_schema_ddl.sql, 02_seed_data.sql, 03_queries_join.sql)
└── tests/(04_qa_tests.sql)`}</pre>
              </div>
            </div>
          )}

          {activeTab === 'evaluacion' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-xl font-bold text-white mb-2">
                5. Criterios de Evaluación y Checkpoints Docentes
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm">
                La calificación final es sobre 100 puntos distribuidos en 5 criterios:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                  <strong className="text-cyan-300">1. Modelado y Normalización:</strong> 20 Puntos
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                  <strong className="text-emerald-300">2. Calidad de Código T-SQL:</strong> 25 Puntos
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                  <strong className="text-purple-300">3. Recursos Tecnológicos:</strong> 20 Puntos
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                  <strong className="text-amber-300">4. Trabajo Colaborativo:</strong> 20 Puntos
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg sm:col-span-2">
                  <strong className="text-blue-300">5. Calidad del Informe Técnico:</strong> 15 Puntos
                </div>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-200">
                <strong className="text-purple-300 block mb-1">Checkpoints Obligatorios:</strong>
                <p>• <strong>Checkpoint 1:</strong> Aprobación del DER al final de la Semana 2.</p>
                <p>• <strong>Checkpoint 2:</strong> Auditoría del Script T-SQL al final de la Semana 4.</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#090d16] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Archivo completo disponible en la raíz del proyecto: <code className="text-cyan-400 font-mono">MANUAL_DEL_ESTUDIANTE.md</code></span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-colors"
          >
            Entendido, Cerrar Manual
          </button>
        </div>
      </div>
    </div>
  );
}
