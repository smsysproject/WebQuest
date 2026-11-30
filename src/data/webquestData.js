export const WEBQUEST_SECTIONS = [
  { id: 'intro', label: '1. Introducción', shortLabel: 'Introducción', icon: 'Sparkles' },
  { id: 'tarea', label: '2. Tarea', shortLabel: 'Tarea', icon: 'Target' },
  { id: 'proceso', label: '3. Proceso y Recursos', shortLabel: 'Proceso', icon: 'Workflow' },
  { id: 'evaluacion', label: '4. Evaluación', shortLabel: 'Rúbrica', icon: 'CheckSquare' },
  { id: 'retroalimentacion', label: '5. Retroalimentación', shortLabel: 'Feedback', icon: 'MessageSquareCheck' },
  { id: 'conclusion', label: '6. Conclusión', shortLabel: 'Conclusión', icon: 'Award' },
  { id: 'equipo', label: '7. Equipo y Evidencias', shortLabel: 'Equipo', icon: 'Users' }
];

export const STUDENT_SECTIONS = [
  { id: 'estudiante-inicio', label: '1. Escenario y Objetivos', shortLabel: 'Inicio & Escenario', icon: 'Sparkles' },
  { id: 'estudiante-tarea', label: '2. Mi Tarea y Roles', shortLabel: 'Tarea & Roles', icon: 'Target' },
  { id: 'estudiante-proceso', label: '3. Proceso (4 Fases)', shortLabel: '4 Fases & T-SQL', icon: 'Workflow' },
  { id: 'estudiante-recursos', label: '4. Materiales de Apoyo', shortLabel: 'Recursos', icon: 'BookOpen' },
  { id: 'estudiante-feedback', label: '5. Autoevaluación y Pares', shortLabel: 'Autoevaluación', icon: 'MessageSquareCheck' },
  { id: 'estudiante-conclusion', label: '6. Conclusión', shortLabel: 'Conclusión', icon: 'Award' }
];

export const TEACHER_SECTIONS = [
  { id: 'docente-rubrica', label: '1. Rúbrica de Evaluación', shortLabel: 'Rúbrica (100 Pts)', icon: 'Award' },
  { id: 'docente-checkpoints', label: '2. Checkpoints y Recursos', shortLabel: 'Checkpoints Docentes', icon: 'Flag' },
  { id: 'docente-equipo', label: '3. Grupo 8 y Evidencias', shortLabel: 'Equipo y Evidencias', icon: 'Users' }
];

export const LEARNING_OBJECTIVES = [
  {
    id: 1,
    title: 'Modelado Conceptual y Lógico (DER)',
    description: 'Traducir requerimientos del negocio a diagramas Entidad-Relación precisos, identificando entidades, atributos, llaves candidatas y tipos de cardinalidad (1:1, 1:N, N:M).',
    tag: 'Modelado de Datos',
    icon: 'Boxes'
  },
  {
    id: 2,
    title: 'Normalización hasta 3FN',
    description: 'Eliminar redundancias, anomalías de inserción, modificación y borrado aplicando rigurosamente la Primera (1FN), Segunda (2FN) y Tercera Forma Normal (3FN).',
    tag: 'Integridad y Calidad',
    icon: 'Layers'
  },
  {
    id: 3,
    title: 'Implementación Robusta con T-SQL',
    description: 'Construir scripts DDL/DML ejecutables en SQL Server con llaves primarias, foráneas, restricciones de verificación (CHECK), valores DEFAULT y reglas de integridad referencial.',
    tag: 'Lenguaje SQL',
    icon: 'Code2'
  },
  {
    id: 4,
    title: 'Consultas Multitabla con JOIN',
    description: 'Diseñar consultas eficientes empleando INNER JOIN, LEFT JOIN, funciones de agregación (COUNT, SUM, AVG) y cláusulas GROUP BY / HAVING para resolver reportes analíticos.',
    tag: 'Análisis de Datos',
    icon: 'DatabaseZap'
  },
  {
    id: 5,
    title: 'Trabajo Colaborativo y Control de Versiones',
    description: 'Gestionar el proyecto de base de datos en equipo mediante tableros ágiles (Trello), control de versiones de scripts (GitHub) y documentación técnica estandarizada.',
    tag: 'Competencias Blandas',
    icon: 'Users2'
  }
];

export const TEAM_ROLES = [
  {
    id: 'architect',
    title: 'Arquitecto de Datos',
    subtitle: 'Modelador DER y Especialista en Normalización',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/40',
    badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    icon: 'Cpu',
    description: 'Lidera la fase conceptual y lógica. Es el responsable de transformar el caos de las hojas de cálculo en una arquitectura relacional sólida y normalizada.',
    responsibilities: [
      'Analizar los requerimientos del caso empresarial y listar entidades con sus atributos.',
      'Diseñar el Diagrama Entidad-Relación (DER) en Draw.io con notación Crow\'s Foot.',
      'Auditar y documentar el proceso de normalización paso a paso (1FN, 2FN y 3FN).',
      'Elaborar el Diccionario de Datos detallando tipos de datos de SQL Server (VARCHAR, INT, DECIMAL, DATETIME2).'
    ],
    deliverables: ['Diagrama DER exportado en alta resolución', 'Matriz de Normalización hasta 3FN', 'Diccionario de Datos estructurado'],
    tools: ['Draw.io (diagrams.net)', 'dbdiagram.io', 'Google Docs']
  },
  {
    id: 'developer',
    title: 'Desarrollador T-SQL',
    subtitle: 'Especialista en Scripts DDL/DML y Consultas',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/40',
    badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    icon: 'Terminal',
    description: 'Convierte el diseño lógico en código físico ejecutable dentro del motor Microsoft SQL Server, asegurando sintaxis impecable y restricciones de integridad.',
    responsibilities: [
      'Codificar el script DDL de creación de la base de datos y todas sus tablas (`CREATE DATABASE`, `CREATE TABLE`).',
      'Definir llaves primarias (`PRIMARY KEY`), llaves foráneas (`FOREIGN KEY`) y constraints (`CHECK`, `DEFAULT`, `UNIQUE`).',
      'Escribir sentencias DML de inserción (`INSERT INTO`) con datos de prueba realistas.',
      'Desarrollar consultas analíticas con `INNER JOIN`, `LEFT JOIN` y agrupamiento (`GROUP BY`, `HAVING`).'
    ],
    deliverables: ['Script `schema.sql` y `data.sql` verificados', 'Consultas de reportes ejecutables', 'Pruebas de compilación exitosa'],
    tools: ['db<>fiddle SQL Server', 'SQL Server Management Studio (SSMS)', 'GitHub']
  },
  {
    id: 'qa',
    title: 'Analista de QA y Documentación',
    subtitle: 'Auditor de Integridad, Datos de Prueba e Informe Final',
    color: 'from-purple-500 to-indigo-600',
    borderColor: 'border-purple-500/40',
    badgeBg: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    icon: 'ShieldCheck',
    description: 'Garantiza la calidad del producto de software. Pone a prueba las restricciones de integridad y consolida el informe técnico profesional de entrega.',
    responsibilities: [
      'Diseñar casos de prueba negativos: verificar que las FK rechacen IDs huérfanos y los CHECK rechacen valores inválidos.',
      'Verificar que no existan inconsistencias entre el Diagrama DER y el script T-SQL final.',
      'Estructurar y redactar el Informe Técnico Final de Consultoría en formato corporativo.',
      'Coordinar el repositorio en GitHub y la bitácora de reuniones y evidencias del equipo.'
    ],
    deliverables: ['Matriz de pruebas de integridad referencial', 'Informe Técnico Final en PDF/Docs', 'Bitácora de evidencias y checklist completado'],
    tools: ['Trello', 'GitHub Projects / Wiki', 'Google Drive / Docs']
  }
];

export const PROCESS_PHASES = [
  {
    phase: 1,
    title: 'Fase 1: Análisis de Requerimientos y Diagrama Entidad-Relación (DER)',
    duration: 'Semana 1 - 2',
    objective: 'Examinar los datos en bruto de la empresa (ventas, clientes, productos, pedidos) e identificar las entidades relacionales.',
    steps: [
      'Descargar o revisar la hoja de cálculo caótica simulada provista en el caso de estudio.',
      'Identificar entidades sustantivas: Clientes, Empleados, Categorías, Productos, Pedidos y Detalles_Pedido.',
      'Definir las llaves primarias candidatas y tipos de relaciones (ejemplo: Un Cliente realiza 1 a N Pedidos; un Pedido contiene 1 a N Productos mediante una tabla intermedia).',
      'Construir el Diagrama Entidad-Relación en Draw.io o dbdiagram.io, aplicando notación formal de pata de gallo (Crow\'s Foot).'
    ],
    tip: 'Consejo Pro: No saltes al código SQL sin tener el DER validado. Cada error corregido en el diagrama ahorra horas de reescritura en T-SQL.'
  },
  {
    phase: 2,
    title: 'Fase 2: Normalización (1FN, 2FN, 3FN) y Diccionario de Datos',
    duration: 'Semana 2 - 3',
    objective: 'Transformar el modelo a una estructura limpia que impida redundancias y garantice consistencia transaccional.',
    steps: [
      'Aplicar 1FN: Asegurar atomicidad en todos los campos (separar nombres y apellidos, direcciones compuestas) y eliminar grupos repetitivos.',
      'Aplicar 2FN: Confirmar que todos los atributos que no formen parte de la clave dependan completamente de la clave primaria completa (evitar dependencias parciales en claves compuestas).',
      'Aplicar 3FN: Eliminar dependencias transitivas (ningún atributo no clave debe depender de otro atributo no clave; por ejemplo, el nombre de la categoría depende del IdCategoria, no del IdProducto).',
      'Redactar el Diccionario de Datos: nombre de columna, tipo de dato en SQL Server, longitud, nulabilidad, clave (PK/FK) y descripción semántica.'
    ],
    tip: 'Regla de oro: En 3FN, cada campo debe depender de "la clave, toda la clave y nada más que la clave, que Dios me ayude".'
  },
  {
    phase: 3,
    title: 'Fase 3: Programación en T-SQL (DDL, DML y Consultas JOIN)',
    duration: 'Semana 3 - 4',
    objective: 'Implementar la base de datos en SQL Server utilizando Transact-SQL con buenas prácticas de nomenclatura y restricciones.',
    steps: [
      'Escribir el bloque DDL para crear la base de datos con validación condicional de existencia.',
      'Crear las tablas en orden topológico estricto: primero tablas maestras/independientes (ej. Categorias, Clientes) y luego dependientes (ej. Pedidos, DetallePedidos) para evitar errores de llaves foráneas.',
      'Establecer constraints: PRIMARY KEY, FOREIGN KEY con `ON UPDATE CASCADE`, restricciones `CHECK` (ej. `PrecioUnitario > 0`), y `DEFAULT` (ej. `FechaCreacion = SYSDATETIME()`).',
      'Poblar las tablas con datos realistas mediante `INSERT INTO`.',
      'Crear al menos 3 consultas avanzadas usando `INNER JOIN`, `LEFT JOIN`, `GROUP BY` y funciones agregadas (`SUM`, `COUNT`).'
    ],
    tip: 'Usa db<>fiddle seleccionando "MS SQL Server" para probar tu código en tiempo real en la nube sin instalar nada.'
  },
  {
    phase: 4,
    title: 'Fase 4: Pruebas de Integridad, Documentación y Presentación',
    duration: 'Semana 4 - 5',
    objective: 'Validar la robustez del sistema, preparar la entrega formal y autoevaluar los resultados obtenidos.',
    steps: [
      'Ejecutar pruebas destructivas voluntarias: intentar insertar un pedido con un cliente inexistente (debe disparar error de Foreign Key).',
      'Probar la inserción de un producto con precio negativo o stock < 0 (debe fallar por la restricción CHECK).',
      'Compilar el Informe Técnico de Consultoría: Portada, Resumen Ejecutivo, DER, Justificación de Normalización, Diccionario de Datos, Script T-SQL comentado y Conclusiones.',
      'Subir el script limpio y la documentación al repositorio de GitHub y organizar la evidencia en el tablero de Trello.'
    ],
    tip: 'Un buen profesional de TI no solo entrega código que funciona: entrega código documentado y a prueba de fallos.'
  }
];

export const SAMPLE_TSQL_CODE = `-- =================================================================
-- PROYECTO: Misión SQL Server - Arquitectos de Datos
-- AUTORES: Danny Rodríguez, Luis David Gil, Jean Carlos Mercedes
-- MOTOR: Microsoft SQL Server 2019/2022 (Transact-SQL)
-- OBJETIVO: Implementación de Esquema Normalizado (3FN) con Constraints
-- =================================================================

-- 1. CREACIÓN DE BASE DE DATOS SEGURA
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'TechCorp_DB')
BEGIN
    CREATE DATABASE TechCorp_DB;
    PRINT '>> Base de datos [TechCorp_DB] creada con éxito.';
END
GO

USE TechCorp_DB;
GO

-- 2. TABLA MAESTRA: Categorias
IF OBJECT_ID('dbo.Categorias', 'U') IS NOT NULL DROP TABLE dbo.Categorias;
CREATE TABLE dbo.Categorias (
    CategoriaID INT IDENTITY(1,1) NOT NULL,
    NombreCategoria NVARCHAR(60) NOT NULL,
    Descripcion NVARCHAR(250) NULL,
    Activo BIT NOT NULL CONSTRAINT DF_Categorias_Activo DEFAULT 1,
    CONSTRAINT PK_Categorias PRIMARY KEY CLUSTERED (CategoriaID),
    CONSTRAINT UQ_Categorias_Nombre UNIQUE (NombreCategoria)
);
GO

-- 3. TABLA MAESTRA: Clientes
IF OBJECT_ID('dbo.Clientes', 'U') IS NOT NULL DROP TABLE dbo.Clientes;
CREATE TABLE dbo.Clientes (
    ClienteID INT IDENTITY(100,1) NOT NULL,
    NombreEmpresa NVARCHAR(100) NOT NULL,
    ContactoPrincipal NVARCHAR(100) NOT NULL,
    Email NVARCHAR(120) NOT NULL,
    Telefono VARCHAR(20) NULL,
    FechaRegistro DATETIME2(0) NOT NULL CONSTRAINT DF_Clientes_Fecha DEFAULT SYSDATETIME(),
    CONSTRAINT PK_Clientes PRIMARY KEY CLUSTERED (ClienteID),
    CONSTRAINT UQ_Clientes_Email UNIQUE (Email)
);
GO

-- 4. TABLA: Productos (Relacionada con Categorias)
IF OBJECT_ID('dbo.Productos', 'U') IS NOT NULL DROP TABLE dbo.Productos;
CREATE TABLE dbo.Productos (
    ProductoID INT IDENTITY(1,1) NOT NULL,
    CategoriaID INT NOT NULL,
    NombreProducto NVARCHAR(120) NOT NULL,
    PrecioUnitario DECIMAL(10,2) NOT NULL,
    StockActual INT NOT NULL,
    CONSTRAINT PK_Productos PRIMARY KEY CLUSTERED (ProductoID),
    CONSTRAINT FK_Productos_Categorias FOREIGN KEY (CategoriaID)
        REFERENCES dbo.Categorias (CategoriaID)
        ON UPDATE CASCADE ON DELETE NO ACTION,
    CONSTRAINT CK_Productos_Precio CHECK (PrecioUnitario > 0),
    CONSTRAINT CK_Productos_Stock CHECK (StockActual >= 0)
);
GO

-- 5. TABLA: Pedidos (Relacionada con Clientes)
IF OBJECT_ID('dbo.Pedidos', 'U') IS NOT NULL DROP TABLE dbo.Pedidos;
CREATE TABLE dbo.Pedidos (
    PedidoID INT IDENTITY(1000,1) NOT NULL,
    ClienteID INT NOT NULL,
    FechaPedido DATETIME2(0) NOT NULL CONSTRAINT DF_Pedidos_Fecha DEFAULT SYSDATETIME(),
    EstadoPedido VARCHAR(20) NOT NULL CONSTRAINT DF_Pedidos_Estado DEFAULT 'Pendiente',
    TotalPedido DECIMAL(12,2) NOT NULL CONSTRAINT DF_Pedidos_Total DEFAULT 0.00,
    CONSTRAINT PK_Pedidos PRIMARY KEY CLUSTERED (PedidoID),
    CONSTRAINT FK_Pedidos_Clientes FOREIGN KEY (ClienteID)
        REFERENCES dbo.Clientes (ClienteID),
    CONSTRAINT CK_Pedidos_Estado CHECK (EstadoPedido IN ('Pendiente', 'Procesado', 'Enviado', 'Cancelado'))
);
GO

-- 6. TABLA DETALLE: DetallePedidos (Relación N:M entre Pedidos y Productos)
IF OBJECT_ID('dbo.DetallePedidos', 'U') IS NOT NULL DROP TABLE dbo.DetallePedidos;
CREATE TABLE dbo.DetallePedidos (
    PedidoID INT NOT NULL,
    ProductoID INT NOT NULL,
    Cantidad INT NOT NULL,
    PrecioVenta DECIMAL(10,2) NOT NULL,
    CONSTRAINT PK_DetallePedidos PRIMARY KEY CLUSTERED (PedidoID, ProductoID),
    CONSTRAINT FK_Detalle_Pedidos FOREIGN KEY (PedidoID) REFERENCES dbo.Pedidos(PedidoID) ON DELETE CASCADE,
    CONSTRAINT FK_Detalle_Productos FOREIGN KEY (ProductoID) REFERENCES dbo.Productos(ProductoID),
    CONSTRAINT CK_Detalle_Cantidad CHECK (Cantidad > 0)
);
GO

-- 7. INSERCIÓN DE DATOS DE PRUEBA
INSERT INTO dbo.Categorias (NombreCategoria, Descripcion)
VALUES ('Servidores & Cloud', 'Hardware empresarial y hosting gestionado'),
       ('Bases de Datos', 'Licencias y servicios administrados SQL');

INSERT INTO dbo.Clientes (NombreEmpresa, ContactoPrincipal, Email, Telefono)
VALUES ('Banco Caribeño S.A.', 'Ing. Martínez', 'contacto@bancocaribeno.com', '+1-809-555-0199'),
       ('Logística Express SRL', 'Lic. Santana', 'operaciones@logisticaexpress.do', '+1-809-555-0244');

INSERT INTO dbo.Productos (CategoriaID, NombreProducto, PrecioUnitario, StockActual)
VALUES (1, 'Servidor Rack Dell PowerEdge', 3450.00, 8),
       (2, 'Licencia SQL Server Enterprise Core', 1890.50, 25);

INSERT INTO dbo.Pedidos (ClienteID, EstadoPedido, TotalPedido)
VALUES (100, 'Procesado', 7231.00);

INSERT INTO dbo.DetallePedidos (PedidoID, ProductoID, Cantidad, PrecioVenta)
VALUES (1000, 1, 1, 3450.00),
       (1000, 2, 2, 1890.50);
GO

-- 8. CONSULTA ANALÍTICA CON JOIN Y CÁLCULOS
SELECT 
    p.PedidoID,
    c.NombreEmpresa AS Cliente,
    cat.NombreCategoria AS Categoria,
    prod.NombreProducto AS Producto,
    dp.Cantidad,
    dp.PrecioVenta,
    (dp.Cantidad * dp.PrecioVenta) AS Subtotal,
    p.EstadoPedido,
    FORMAT(p.FechaPedido, 'dd/MM/yyyy HH:mm') AS FechaRegistro
FROM dbo.Pedidos p
INNER JOIN dbo.Clientes c ON p.ClienteID = c.ClienteID
INNER JOIN dbo.DetallePedidos dp ON p.PedidoID = dp.PedidoID
INNER JOIN dbo.Productos prod ON dp.ProductoID = prod.ProductoID
INNER JOIN dbo.Categorias cat ON prod.CategoriaID = cat.CategoriaID
ORDER BY p.PedidoID DESC, Subtotal DESC;
GO`;

export const TECH_RESOURCES = [
  {
    category: 'Herramientas de Ejecución y Modelado en Línea',
    items: [
      {
        name: 'db<>fiddle (SQL Server en Línea)',
        url: 'https://dbfiddle.uk/?rdbms=sqlserver_2019',
        badge: 'Compilador Web T-SQL',
        desc: 'Entorno de ejecución en línea gratuito para Microsoft SQL Server. Permite probar esquemas, sentencias DDL, triggers y consultas sin instalar nada localmente.',
        icon: 'Terminal',
        actionLabel: 'Abrir db<>fiddle'
      },
      {
        name: 'Draw.io (diagrams.net)',
        url: 'https://app.diagrams.net/',
        badge: 'Modelador DER',
        desc: 'Herramienta profesional y abierta para diagramas entidad-relación con plantillas Crow\'s Foot, exportación en PNG/SVG e integración con Google Drive.',
        icon: 'Boxes',
        actionLabel: 'Abrir Draw.io'
      },
      {
        name: 'dbdiagram.io',
        url: 'https://dbdiagram.io/',
        badge: 'DBML a SQL',
        desc: 'Diseña esquemas visuales escribiendo código simple (DBML) y expórtalos directamente a script DDL para SQL Server.',
        icon: 'Network',
        actionLabel: 'Explorar dbdiagram'
      }
    ]
  },
  {
    category: 'Plataformas de Colaboración y Gestión Ágil',
    items: [
      {
        name: 'Trello - Tablero Kanban',
        url: 'https://trello.com/',
        badge: 'Gestión Ágil',
        desc: 'Organiza las tareas del WebQuest en columnas Por Hacer, En Proceso, En Revisión y Terminado con asignación de roles para el equipo.',
        icon: 'Kanban',
        actionLabel: 'Ir a Trello'
      },
      {
        name: 'GitHub - Control de Versiones',
        url: 'https://github.com/',
        badge: 'Repositorio Git',
        desc: 'Almacena el historial de commits de los scripts `.sql`, README del proyecto y el diccionario de datos con control de cambios transparente.',
        icon: 'GitBranch',
        actionLabel: 'Ir a GitHub'
      },
      {
        name: 'Google Docs / Workspace',
        url: 'https://docs.google.com/',
        badge: 'Documento Técnico',
        desc: 'Redacción colaborativa en tiempo real del informe de consultoría técnica y matriz de pruebas con control de sugerencias.',
        icon: 'FileText',
        actionLabel: 'Abrir Google Docs'
      }
    ]
  },
  {
    category: 'Documentación Oficial y Recursos Multimedia',
    items: [
      {
        name: 'Microsoft Learn: Transact-SQL (T-SQL)',
        url: 'https://learn.microsoft.com/es-es/sql/t-sql/language-reference?view=sql-server-ver16',
        badge: 'Documentación Oficial',
        desc: 'Referencia canónica de Microsoft sobre sintaxis DDL, DML, tipos de datos, restricciones y funciones integradas de SQL Server.',
        icon: 'BookOpen',
        actionLabel: 'Consultar MS Learn'
      },
      {
        name: 'Guía de Normalización de Bases de Datos',
        url: 'https://learn.microsoft.com/es-es/office/troubleshoot/access/database-normalization-description',
        badge: 'Teoría 1FN, 2FN, 3FN',
        desc: 'Explicación detallada con ejemplos prácticos sobre la eliminación de redundancias y dependencias funcionales.',
        icon: 'GraduationCap',
        actionLabel: 'Leer Guía de Normalización'
      },
      {
        name: 'Tutorial SQL Server JOINs Visuales',
        url: 'https://www.w3schools.com/sql/sql_join.asp',
        badge: 'Guía Interactiva',
        desc: 'Comprende el funcionamiento gráfico y conceptual de INNER, LEFT, RIGHT y FULL OUTER JOINs con ejemplos interactivos.',
        icon: 'Eye',
        actionLabel: 'Ver Tutorial de JOINs'
      }
    ]
  }
];

export const RUBRIC_CRITERIA = [
  {
    id: 'modeling',
    name: '1. Modelado Conceptual y Normalización',
    weight: 20,
    levels: [
      {
        score: 20,
        label: 'Excelente',
        desc: 'El DER representa perfectamente todas las entidades y cardinalidades. El proceso de normalización hasta 3FN está rigurosamente justificado, sin anomalías de redundancia ni dependencias parciales/transitivas.'
      },
      {
        score: 15,
        label: 'Bueno',
        desc: 'El DER es claro y cumple hasta 3FN, aunque presenta detalles menores en la justificación de relaciones intermedias o nomenclatura de claves foráneas.'
      },
      {
        score: 10,
        label: 'En Proceso',
        desc: 'El modelo alcanza 2FN pero mantiene campos calculados o dependencias transitivas no resueltas. El DER omite cardinalidades o tipos de datos.'
      },
      {
        score: 5,
        label: 'Inicial',
        desc: 'Estructura en hojas de cálculo no normalizada (apenas 1FN). Faltan entidades clave o el DER es incompleto e inconsistente.'
      }
    ]
  },
  {
    id: 'tsql',
    name: '2. Calidad y Robustez del Código T-SQL',
    weight: 25,
    levels: [
      {
        score: 25,
        label: 'Excelente',
        desc: 'Script T-SQL impecable, ordenado lógicamente y comentado. Uso maestro de PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT y datos de prueba. Consultas complejas con JOIN y funciones de agregación optimizadas.'
      },
      {
        score: 20,
        label: 'Bueno',
        desc: 'Script funcional que compila sin errores. Incluye llaves y restricciones principales. Las consultas JOIN resuelven los requerimientos aunque con formato básico.'
      },
      {
        score: 13,
        label: 'En Proceso',
        desc: 'El script compila con advertencias o faltan restricciones críticas (CHECK o DEFAULT). Las consultas son simples (solo SELECT básicos sin JOIN).'
      },
      {
        score: 6,
        label: 'Inicial',
        desc: 'El script contiene errores de sintaxis, violaciones de llaves o no respeta el orden de creación de tablas. Incompleto.'
      }
    ]
  },
  {
    id: 'tech_resources',
    name: '3. Uso de Recursos Tecnológicos y Herramientas',
    weight: 20,
    levels: [
      {
        score: 20,
        label: 'Excelente',
        desc: 'Aprovechamiento ejemplar de herramientas de software: DER en Draw.io/dbdiagram, pruebas ejecutadas en db<>fiddle, repositorio GitHub con commits documentados y tablero Trello actualizado.'
      },
      {
        score: 15,
        label: 'Bueno',
        desc: 'Uso correcto de la mayoría de las herramientas digitales recomendadas (diagramador y repositorio), evidenciando trabajo digital estructurado.'
      },
      {
        score: 10,
        label: 'En Proceso',
        desc: 'Uso limitado de recursos digitales. Diagrama hecho a mano o repositorio sin control de versiones significativo (un solo commit).'
      },
      {
        score: 5,
        label: 'Inicial',
        desc: 'No se utilizaron las herramientas colaborativas ni de modelado solicitadas en la guía del WebQuest.'
      }
    ]
  },
  {
    id: 'collaboration',
    name: '4. Trabajo Colaborativo y Asignación de Roles',
    weight: 20,
    levels: [
      {
        score: 20,
        label: 'Excelente',
        desc: 'Evidencias contundentes de roles activos y balanceados (Arquitecto, Desarrollador, QA). Comunicación fluida registrada en Trello, reuniones y pull requests colaborativos.'
      },
      {
        score: 15,
        label: 'Bueno',
        desc: 'Los tres integrantes participaron con roles identificados y cumplieron con sus entregables dentro de los tiempos estipulados.'
      },
      {
        score: 10,
        label: 'En Proceso',
        desc: 'Participación desequilibrada donde uno o dos integrantes asumieron casi la totalidad del proyecto. Evidencias de trabajo en equipo débiles.'
      },
      {
        score: 5,
        label: 'Inicial',
        desc: 'Sin evidencias de trabajo colaborativo ni definición de roles. Conflictos de coordinación no resueltos.'
      }
    ]
  },
  {
    id: 'creativity_report',
    name: '5. Calidad del Informe Técnico y Presentación',
    weight: 15,
    levels: [
      {
        score: 15,
        label: 'Excelente',
        desc: 'Informe técnico corporativo de nivel consultoría: redacción precisa, fundamentación teórica sólida, diccionario de datos visual y conclusiones orientadas a la toma de decisiones empresariales.'
      },
      {
        score: 12,
        label: 'Bueno',
        desc: 'Informe bien estructurado con todas las secciones requeridas, ortografía adecuada y presentación clara de los resultados.'
      },
      {
        score: 8,
        label: 'En Proceso',
        desc: 'Informe incompleto o con formato descuidado. Faltan conclusiones técnicas o explicaciones del diccionario de datos.'
      },
      {
        score: 4,
        label: 'Inicial',
        desc: 'Informe deficiente, carente de rigor técnico, sin portada ni estructura solicitada.'
      }
    ]
  }
];

export const SELF_EVALUATION_ITEMS = [
  { id: 'item1', text: 'Identifiqué claramente las entidades, atributos y relaciones sin confundir tablas maestras con transaccionales.' },
  { id: 'item2', text: 'Verifiqué que el modelo cumple las tres formas normales (1FN, 2FN y 3FN), erradicando redundancias.' },
  { id: 'item3', text: 'Escribí y probé el script DDL en SQL Server asegurando que todas las Primary Keys y Foreign Keys estén activas.' },
  { id: 'item4', text: 'Añadí restricciones de integridad indispensables (CHECK para valores válidos, DEFAULT para fechas o estados).' },
  { id: 'item5', text: 'Diseñé consultas multitabla con INNER JOIN y LEFT JOIN capaces de responder preguntas de negocio reales.' },
  { id: 'item6', text: 'Desempeñé activamente mi rol asignado y sincronicé mis avances en Trello y GitHub con mis compañeros.' }
];

export const DOCENTE_CHECKPOINTS = [
  {
    checkpoint: 'Checkpoint 1: Aprobación del DER y Normalización',
    phase: 'Fin de Semana 2',
    status: 'Hito Obligatorio',
    description: 'Revisión técnica del Diagrama Entidad-Relación y la justificación 3FN con el docente tutor antes de escribir una sola línea de código SQL.',
    requirements: [
      'Presentar el DER en Draw.io con notación formal.',
      'Explicar verbalmente cómo se resolvió la normalización de la tabla de detalles.',
      'Aprobación formal del docente requerida para avanzar a la codificación T-SQL.'
    ]
  },
  {
    checkpoint: 'Checkpoint 2: Auditoría del Script T-SQL y Pruebas',
    phase: 'Fin de Semana 4',
    status: 'Pre-Entrega Final',
    description: 'Auditoría en vivo de la compilación del script en SQL Server / db<>fiddle y verificación de la suite de pruebas de integridad referencial.',
    requirements: [
      'Compilación del script sin errores ni advertencias de llaves.',
      'Demostración de consultas con JOIN funcionando con datos de prueba.',
      'Revisión del borrador del informe técnico y retroalimentación docente para pulir detalles finales.'
    ]
  }
];

export const REFLECTION_QUESTIONS = [
  {
    question: '¿Qué impacto económico y operativo tiene para una empresa mantener sus datos en hojas de cálculo frente a un RDBMS como SQL Server?',
    answer: 'Las hojas de cálculo provocan datos duplicados, pérdida de transaccionalidad (ACID), falta de concurrencia multiusuario y graves riesgos de seguridad. SQL Server asegura integridad referencial, backups automatizados, auditoría, permisos basados en roles y capacidad de procesar millones de registros con alta disponibilidad.'
  },
  {
    question: '¿Por qué la Tercera Forma Normal (3FN) es el estándar dorado en la mayoría de los sistemas transaccionales OLTP?',
    answer: 'Porque equilibra a la perfección la eliminación de anomalías de modificación y borrado con el rendimiento del motor de base de datos. Cada dato no clave depende exclusivamente de la clave primaria, eliminando dependencias transitivas que generarían inconsistencias graves en facturación o inventarios.'
  },
  {
    question: '¿Cómo influyó el trabajo en equipo y la división de roles en la calidad de la solución entregada?',
    answer: 'La especialización en roles (Arquitecto, Desarrollador T-SQL, Auditor QA) permite que cada integrante profundice en su área de dominio mientras las herramientas colaborativas (GitHub, Trello) garantizan que el producto final esté perfectamente integrado y probado bajo estándares de la industria.'
  }
];

export const NEXT_STEPS_TOPICS = [
  {
    title: 'Procedimientos Almacenados (Stored Procedures)',
    desc: 'Encapsula lógica de negocio en el servidor para optimizar tiempos de ejecución, reducir tráfico de red y prevenir inyecciones SQL.',
    icon: 'Terminal'
  },
  {
    title: 'Vistas Indexadas (Materialized Views)',
    desc: 'Crea abstracciones de seguridad sobre tablas sensibles y acelera consultas analíticas complejas mediante almacenamiento físico de resultados.',
    icon: 'Layers'
  },
  {
    title: 'Optimización con Índices (Clustered & Non-Clustered)',
    desc: 'Aprende a analizar planes de ejecución (Execution Plans) para convertir búsquedas de escaneo completo (Table Scan) en búsquedas directas (Index Seek).',
    icon: 'Zap'
  },
  {
    title: 'Seguridad y Permisos Granulares',
    desc: 'Implementa el principio de mínimo privilegio con usuarios de base de datos, roles de aplicación y encriptación transparente (TDE).',
    icon: 'ShieldCheck'
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Danny Rodríguez',
    role: 'Docente / Facilitador de TI',
    focus: 'Especialista en Arquitectura de Datos y Normalización',
    avatar: 'DR',
    color: 'from-cyan-500 to-blue-600'
  },
  {
    name: 'Luis David Gil',
    role: 'Docente / Facilitador de TI',
    focus: 'Especialista en Aseguramiento de Calidad y Didáctica Tecnológica',
    avatar: 'LG',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    name: 'Jean Carlos Mercedes',
    role: 'Docente / Facilitador de TI',
    focus: 'Especialista en Desarrollo Transact-SQL y Bases de Datos',
    avatar: 'JM',
    color: 'from-purple-500 to-indigo-600'
  }
];

export const COLLABORATIVE_EVIDENCES = [
  {
    id: 1,
    title: 'Historial de Commits / Repositorio GitHub',
    subtitle: 'Control de versiones del script T-SQL y documentación',
    desc: 'Registro transparente del flujo de trabajo con commits semánticos, branches por funcionalidad (`feature/der-model`, `feature/tsql-schema`) y revisiones de código cruzadas.',
    badge: 'GitHub Repository',
    icon: 'GitBranch',
    actionText: 'Ver Repositorio GitHub',
    url: 'https://github.com/smsysproject/WebQuest.git'
  },
  {
    id: 2,
    title: 'Tablero Ágil de Tareas en Trello',
    subtitle: 'Gestión Kanban con asignación de roles colaborativos',
    desc: 'Tablero de seguimiento en tiempo real con tarjetas asignadas al Arquitecto, Desarrollador T-SQL y Analista QA, con fechas límite y listas de verificación.',
    badge: 'Trello Board',
    icon: 'Kanban',
    actionText: 'Abrir Tablero Trello',
    // PLACEHOLDER EDITABLE: Reemplazar '#' por el enlace real al tablero de Trello
    url: '#'
  },
  {
    id: 3,
    title: 'Minutas y Capturas de Reuniones Virtuales',
    subtitle: 'Sesiones de sincronización y acuerdos de equipo',
    desc: 'Evidencias visuales de sesiones de trabajo grupal sincronizadas vía Google Meet / Discord, con minutas de acuerdos para cada fase del proyecto.',
    badge: 'Google Meet / Zoom',
    icon: 'Video',
    actionText: 'Ver Registro de Reuniones',
    // PLACEHOLDER EDITABLE: Reemplazar '#' por el enlace real a la carpeta de evidencias de reuniones
    url: '#'
  },
  {
    id: 4,
    title: 'Documento Colaborativo en Google Docs',
    subtitle: 'Informe técnico de consultoría con edición compartida',
    desc: 'Borradores con historial de versiones, comentarios cruzados y revisiones del docente tutor antes de la entrega formal final.',
    badge: 'Google Workspace',
    icon: 'FileText',
    actionText: 'Abrir Documento Google Docs',
    // PLACEHOLDER EDITABLE: Reemplazar '#' por el enlace real al documento de Google Docs
    url: '#'
  }
];
