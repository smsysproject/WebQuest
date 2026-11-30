# WebQuest: Misión SQL Server | Arquitectos de Datos

Aplicación web educativa interactiva desarrollada en **React 18 + Vite + Tailwind CSS + Lucide React**, diseñada como un **WebQuest metodológico** para la enseñanza y aprendizaje de **Bases de Datos Relacionales en Microsoft SQL Server** (Normalización hasta 3FN, Transact-SQL, Constraints e Integridad Referencial).

---

## 👥 Equipo de Autores y Diseñadores Curriculares
- **Danny Rodríguez** (Docente / Facilitador de TI)
- **Luis David Gil** (Docente / Facilitador de TI)
- **Jean Carlos Mercedes** (Docente / Facilitador de TI)

*Programa:* Posgrado en Habilitación Docente — Didáctica de la Informática.

---

## 🚀 Características Principales

1. **Tema Tecnológico Oscuro y Moderno:** Paleta de colores pizarra/azul marino (`slate-950`) con acentos vibrantes en cian (`#06b6d4`) y esmeralda (`#10b981`), tipografía Inter y código en fuente monoespaciada Fira Code.
2. **Navegación Fija e Inteligente (Sticky Navbar):**
   - Transición fluida (smooth scroll) entre las 7 secciones obligatorias.
   - Indicador de progreso de lectura en vivo y detección automática de la sección activa al hacer scroll.
   - Menú móvil adaptable.
3. **Las 7 Secciones del WebQuest:**
   - **01. Introducción:** Caso de consultoría empresarial (*Crisis de Datos en NovaLogistics Corp*), relevancia de SQL Server en el sector productivo y 5 objetivos de aprendizaje medibles e interactivos.
   - **02. Tarea:** Especificación de los 3 entregables formales (DER, Script `.sql`, Informe Técnico) y los 3 roles colaborativos obligatorios (*Arquitecto de Datos*, *Desarrollador T-SQL* y *Analista de QA/Documentación*).
   - **03. Proceso y Recursos Tecnológicos:**
     - 4 fases interactivas con acordeón/stepper de progreso.
     - Bloque de código Transact-SQL de ejemplo (110 líneas de DDL, DML, constraints y consultas `JOIN`) con botón funcional de **"Copiar código"**.
     - Integración de recursos digitales reales: `db<>fiddle` (SQL Server), `Draw.io`, `dbdiagram.io`, `Trello`, `GitHub`, `Google Docs` y documentación de `Microsoft Learn`.
   - **04. Evaluación (Rúbrica Interactiva sobre 100 Puntos):** 5 criterios con 4 niveles de desempeño seleccionables que calculan la puntuación global automáticamente en tiempo real con botón de reinicio.
   - **05. Retroalimentación y Mejora Continua:**
     - Checklist interactivo de autoevaluación con barra de porcentaje dinámico.
     - Formulario de Revisión por Pares (Peer Review) que genera un informe estructurado con botón de **"Copiar retroalimentación"**.
     - Checkpoints formativos del docente (Hito 1: DER / Hito 2: Script T-SQL).
   - **06. Conclusión:** Síntesis de competencias técnicas y blandas, preguntas metacognitivas desplegables y ruta de continuidad en SQL Server (SPs, Vistas, Índices y Seguridad).
   - **07. Equipo y Evidencias Colaborativas:** Perfiles de Danny Rodríguez, Luis David Gil y Jean Carlos Mercedes, junto con 4 tarjetas de evidencias colaborativas (GitHub, Trello, Reuniones, Google Docs) con placeholders editables claramente comentados.

---

## 🛠️ Comandos de Desarrollo y Compilación

### 1. Iniciar servidor de desarrollo local
```bash
npm run dev
```
Abre automáticamente en `http://localhost:3000`.

### 2. Compilar para producción (Listo para Firebase)
```bash
npm run build
```
Genera la carpeta optimizada y minificada en `dist/`.

### 3. Previsualizar la versión de producción localmente
```bash
npm run preview
```

---

## 🌐 Despliegue en Firebase Hosting (SPA)

El repositorio incluye el archivo [firebase.json](file:///c:/Users/Ing%20Rodriguez/Desktop/Posgrado%20Habilitacion%20Docente/Didactica%202/WebQuest/firebase.json) configurado para servir la carpeta `dist` con rewrites para Single Page Application:

```bash
# 1. Iniciar sesión en Firebase (si no lo has hecho)
firebase login

# 2. Inicializar proyecto (o vincular uno existente)
firebase init hosting

# 3. Desplegar
firebase deploy --only hosting
```

---

## ✏️ Personalización de Enlaces de Evidencias

Para sustituir los enlaces de las evidencias por los URLs reales de su repositorio o tablero:
1. Abra el archivo [src/data/webquestData.js](file:///c:/Users/Ing%20Rodriguez/Desktop/Posgrado%20Habilitacion%20Docente/Didactica%202/WebQuest/src/data/webquestData.js).
2. Busque la constante `COLLABORATIVE_EVIDENCES`.
3. Sustituya el placeholder `'#'` en la propiedad `url` de cada tarjeta (GitHub, Trello, Reuniones y Google Docs).
