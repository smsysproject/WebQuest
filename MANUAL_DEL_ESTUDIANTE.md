# MANUAL INTEGRAL DEL ESTUDIANTE
## WebQuest: "Misión SQL Server: Arquitectos de Datos"
### Didáctica de la Informática — Posgrado en Habilitación Docente

---

**Comité de Diseño Curricular y Docente:**
- **Danny Rodríguez** — Especialista en Arquitectura de Datos y Normalización
- **Luis David Gil** — Especialista en Aseguramiento de Calidad y Didáctica Tecnológica
- **Jean Carlos Mercedes** — Especialista en Desarrollo Transact-SQL y Bases de Datos

---

## 1. PRESENTACIÓN Y ESCENARIO DE LA MISIÓN

¡Bienvenido(a) al equipo de consultoría élite en Tecnologías de la Información!

Has sido convocado junto a dos colegas para resolver una crisis operacional crítica en **NovaLogistics Corp**, una corporación proveedora de equipamiento y suministros tecnológicos que ha experimentado un crecimiento comercial acelerado del 300%.

### El Problema Real
La empresa maneja toda su facturación, inventario, clientes y despachos en **hojas de cálculo de Excel dispersas**, lo que ha provocado:
1. **Redundancia y duplicidad de datos:** El mismo cliente tiene direcciones y teléfonos contradictorios en distintos archivos.
2. **Anomalías de actualización e inconsistencias:** Al cambiar el precio de un producto en una hoja, los pedidos anteriores y posteriores quedan desfasados.
3. **Pérdida de transaccionalidad e integridad:** No existen restricciones que impidan registrar ventas de productos inexistentes o precios negativos.
4. **Falta de seguridad y concurrencia:** Múltiples departamentos sobreescriben los archivos generando corrupción de datos.

### Su Encomienda
Diseñar, normalizar e implementar una base de datos relacional de grado empresarial bajo el motor **Microsoft SQL Server**, garantizando cumplimiento estricto de la **Tercera Forma Normal (3FN)**, restricciones de integridad (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `DEFAULT`, `UNIQUE`), sentencias de inserción de datos de prueba y consultas analíticas multitabla (`INNER JOIN`, `LEFT JOIN`).

---

## 2. OBJETIVOS DE APRENDIZAJE

Al culminar esta misión, cada estudiante será capaz de:
1. **Modelar conceptual y lógicamente** un dominio empresarial traduciéndolo a un Diagrama Entidad-Relación (DER) con notación Crow's Foot.
2. **Aplicar rigurosamente el proceso de normalización** eliminando anomalías de inserción, modificación y borrado hasta 3FN.
3. **Escribir código Transact-SQL (T-SQL)** limpio, estándar y ejecutable para la creación del esquema y tablas con sus restricciones.
4. **Diseñar consultas multitabla** con `JOIN` y funciones de agregación (`COUNT`, `SUM`, `AVG`, `GROUP BY`) que respondan a preguntas analíticas de negocio.
5. **Gestionar un proyecto de software en equipo** utilizando control de versiones (GitHub), tableros ágiles (Trello) y suite de pruebas de integridad.

---

## 3. LOS 3 ROLES COLABORATIVOS OBLIGATORIOS

Cada equipo estará conformado exactamente por **3 estudiantes**. Cada integrante asumirá la responsabilidad de un rol principal, sin perjuicio de colaborar y validar el trabajo de los demás:

```
+---------------------------------------------------------------------------------+
|                                 EQUIPO DE TI                                    |
+--------------------------+------------------------------+-----------------------+
|  1. ARQUITECTO DE DATOS  |    2. DESARROLLADOR T-SQL    |   3. ANALISTA DE QA   |
|   (Modelador DER / 3FN)  |    (Scripts DDL/DML/JOIN)    | (Pruebas & Documento) |
+--------------------------+------------------------------+-----------------------+
```

### Rol A: Arquitecto de Datos (Modelador DER y Normalización)
- **Misión:** Liderar la transformación de los datos en bruto a la estructura relacional.
- **Responsabilidades:**
  1. Identificar las entidades sustantivas del caso: `Clientes`, `Categorias`, `Productos`, `Pedidos`, `DetallePedidos`.
  2. Determinar las llaves primarias candidatas y tipos de cardinalidad (1:1, 1:N, N:M).
  3. Resolver relaciones de muchos a muchos mediante tablas intermedias/asociativas.
  4. Diseñar el diagrama DER formal en **Draw.io** o **dbdiagram.io** con notación Crow's Foot.
  5. Documentar el proceso de normalización demostrando cómo se cumple 1FN, 2FN y 3FN.
  6. Redactar el **Diccionario de Datos**: tabla, columna, tipo de dato T-SQL, longitud, nulabilidad, PK/FK y descripción.

### Rol B: Desarrollador Transact-SQL (Programador DDL/DML)
- **Misión:** Materializar el modelo relacional en código ejecutable en Microsoft SQL Server.
- **Responsabilidades:**
  1. Redactar el script `schema.sql` con la sentencia `CREATE DATABASE` y creación ordenada de tablas respetando la jerarquía de dependencias (primero tablas maestras, luego tablas hijas).
  2. Implementar `PRIMARY KEY`, `FOREIGN KEY` (con `ON UPDATE CASCADE` o reglas pertinentes), restricciones `CHECK` (ej. precio > 0, stock >= 0) y valores `DEFAULT` (ej. fechas automáticas con `SYSDATETIME()`).
  3. Elaborar el script `data.sql` con inserciones de prueba consistentes (`INSERT INTO`).
  4. Programar al menos 3 consultas avanzadas con `INNER JOIN` y `LEFT JOIN` que entreguen reportes ejecutivos.
  5. Probar y verificar la compilación limpia del script en **db<>fiddle** o **SQL Server Management Studio (SSMS)**.

### Rol C: Analista de QA y Documentación (Auditor de Calidad y Entrega)
- **Misión:** Auditar la robustez del sistema, diseñar la batería de pruebas y consolidar el informe final.
- **Responsabilidades:**
  1. Diseñar y ejecutar **pruebas destructivas / de integridad**: verificar que el motor rechace inserciones inválidas (IDs huérfanos en FKs, valores negativos en CHECKs, campos nulos no permitidos).
  2. Contrastar el DER del Arquitecto con el script del Desarrollador T-SQL para certificar cero inconsistencias.
  3. Gestionar el tablero de **Trello** asignando tareas y supervisando el avance de cada hito.
  4. Administrar el repositorio en **GitHub**, garantizando que los commits sean semánticos y reflejen aportes de todos.
  5. Redactar el **Informe Técnico Final de Consultoría** en Google Docs/Word y consolidar las evidencias de reuniones virtuales.

---

## 4. RUTA DE TRABAJO EN 4 FASES (SEMANA POR SEMANA)

### FASE 1: Análisis de Requerimientos y Modelado Conceptual (Semanas 1-2)
1. **Paso 1.1:** Reunión de equipo para analizar el inventario y facturas en bruto de NovaLogistics Corp.
2. **Paso 1.2:** Crear el tablero de Trello con las columnas: `Backlog`, `En Proceso`, `En Revisión / QA`, `Terminado`.
3. **Paso 1.3:** Crear el repositorio en GitHub titulado `Mision-SQLServer-[NombreEquipo]` y clonarlo localmente.
4. **Paso 1.4:** El Arquitecto de Datos elabora el borrador del Diagrama Entidad-Relación en Draw.io.
5. **CHECKPOINT 1 CON EL DOCENTE:** Presentar el DER y sustentar las entidades y cardinalidades elegidas. **No se permite iniciar código T-SQL sin la aprobación del Checkpoint 1.**

### FASE 2: Normalización (1FN, 2FN, 3FN) y Diccionario de Datos (Semanas 2-3)
1. **Paso 2.1 — Primera Forma Normal (1FN):**
   - Garantizar que cada columna contenga valores atómicos (indivisibles). Separar nombres completos en `Nombres` y `Apellidos`, y direcciones compuestas en `Calle`, `Ciudad`, `Pais`.
   - Eliminar grupos repetitivos o columnas multivaluadas (ej. `Telefono1`, `Telefono2` deben manejarse adecuadamente).
   - Definir una clave primaria única para cada registro.
2. **Paso 2.2 — Segunda Forma Normal (2FN):**
   - Asegurarse de que el modelo ya cumpla 1FN.
   - Eliminar dependencias parciales: todos los atributos no clave deben depender por completo de la clave primaria. En tablas con clave primaria compuesta (como `DetallePedidos`), los atributos como la descripción del producto deben pertenecer a la tabla `Productos`, no al detalle.
3. **Paso 2.3 — Tercera Forma Normal (3FN):**
   - Asegurarse de que el modelo ya cumpla 2FN.
   - Eliminar dependencias transitivas: ningún atributo no clave debe depender de otro atributo no clave. Por ejemplo, en `Productos`, el campo `NombreCategoria` no debe estar directamente en la tabla, sino referenciado mediante `CategoriaID` que apunta a la tabla maestra `Categorias`.
4. **Paso 2.4:** Documentar la matriz de normalización paso a paso y redactar el Diccionario de Datos.

### FASE 3: Programación en Transact-SQL (Semanas 3-4)
1. **Paso 3.1:** El Desarrollador T-SQL escribe el script de base de datos.
   - Orden estricto de creación para evitar errores de compilación de Foreign Keys:
     1. Tabla `Categorias`
     2. Tabla `Clientes`
     3. Tabla `Productos` (con FK a `Categorias`)
     4. Tabla `Pedidos` (con FK a `Clientes`)
     5. Tabla `DetallePedidos` (con PK compuesta `(PedidoID, ProductoID)` y FKs a `Pedidos` y `Productos`).
2. **Paso 3.2:** Añadir restricciones avanzadas:
   ```sql
   CONSTRAINT CK_Productos_Precio CHECK (PrecioUnitario > 0),
   CONSTRAINT CK_Productos_Stock CHECK (StockActual >= 0),
   CONSTRAINT CK_Detalle_Cantidad CHECK (Cantidad > 0),
   CONSTRAINT DF_Pedidos_Fecha DEFAULT SYSDATETIME(),
   CONSTRAINT DF_Pedidos_Estado DEFAULT 'Pendiente'
   ```
3. **Paso 3.3:** Añadir sentencias de inserción `INSERT INTO` con datos representativos.
4. **Paso 3.4:** Diseñar y probar las consultas multitabla con `JOIN`:
   - Reporte de facturación detallada por cliente y pedido.
   - Reporte de productos más vendidos con `SUM(Cantidad)` y `GROUP BY`.
   - Reporte de clientes sin pedidos registrados utilizando `LEFT JOIN` con `WHERE p.PedidoID IS NULL`.
5. **CHECKPOINT 2 CON EL DOCENTE:** Presentación del script compilando exitosamente en db<>fiddle / SSMS y demostración de las consultas.

### FASE 4: Auditoría QA, Documentación y Entrega (Semana 5)
1. **Paso 4.1:** El Analista de QA ejecuta la suite de pruebas negativas:
   - Intentar registrar un detalle de pedido con un `ProductoID` inventado (debe ser bloqueado por la FK).
   - Intentar registrar un producto con precio negativo (debe ser bloqueado por el CHECK).
2. **Paso 4.2:** El equipo completa el **Checklist de Autoevaluación** en la aplicación web del WebQuest (100% requerido).
3. **Paso 4.3:** Realizar la **Revisión por Pares (Peer Review)** con otro equipo asignado por el docente, registrando fortalezas y sugerencias de mejora.
4. **Paso 4.4:** Consolidar el informe técnico final en PDF y verificar los enlaces de evidencias (GitHub, Trello, Google Docs).

---

## 5. ESPECIFICACIÓN DE LOS 3 ENTREGABLES FINALES

| Entregable | Responsable Líder | Formato Aceptado | Criterios Clave de Aprobación |
| :--- | :--- | :--- | :--- |
| **1. Diagrama DER** | Arquitecto de Datos | Archivo `.PNG` en alta resolución o `.PDF` | Notación Crow's Foot completa, nombres de entidades en plural/singular coherente, llaves PK y FK identificadas, cardinalidades exactas y justificación de 3FN. |
| **2. Script T-SQL** | Desarrollador T-SQL | Archivo `.sql` con codificación UTF-8 | Compila al 100% sin errores de sintaxis, jerarquía correcta de tablas, constraints `CHECK`/`DEFAULT`, datos de prueba e inclusión de consultas `JOIN` comentadas. |
| **3. Informe Técnico de Consultoría** | Analista de QA | Documento PDF / Google Docs corporativo | Portada con integrantes y roles, Resumen Ejecutivo, Diccionario de Datos, Matriz de Normalización, Matriz de Pruebas QA y Bitácora de Evidencias de Trabajo en Equipo. |

---

## 6. GUÍA DE HERRAMIENTAS TECNOLÓGICAS RECOMENDADAS

### 1. db<>fiddle (SQL Server en Línea)
- **URL:** [https://dbfiddle.uk/?rdbms=sqlserver_2019](https://dbfiddle.uk/?rdbms=sqlserver_2019)
- **Uso:** Permite probar el script sin necesidad de instalar SQL Server localmente. Permite compartir el link permanente de ejecución con el docente y el equipo de QA.

### 2. Draw.io (diagrams.net)
- **URL:** [https://app.diagrams.net/](https://app.diagrams.net/)
- **Uso:** Abre la biblioteca "Entity Relation" para utilizar las figuras normalizadas de Crow's Foot. Permite exportar en PNG transparente y guardar en Google Drive.

### 3. Trello (Gestión Ágil)
- **URL:** [https://trello.com/](https://trello.com/)
- **Estructura recomendada del tablero:**
  - Columna 1: *Recursos y Enlaces del Proyecto*
  - Columna 2: *Por Hacer (To Do)*
  - Columna 3: *En Proceso (Doing)*
  - Columna 4: *Pruebas de Calidad (QA Review)*
  - Columna 5: *Aprobado por el Docente (Done)*

### 4. GitHub (Control de Versiones)
- **URL:** [https://github.com/](https://github.com/)
- **Estructura recomendada del repositorio:**
  ```text
  ├── README.md
  ├── docs/
  │   ├── Diagrama_DER.png
  │   ├── Diccionario_Datos.pdf
  │   └── Informe_Tecnico_NovaLogistics.pdf
  ├── sql/
  │   ├── 01_schema_ddl.sql
  │   ├── 02_seed_data.sql
  │   └── 03_analytical_queries.sql
  └── tests/
      └── 04_qa_integrity_tests.sql
  ```

---

## 7. RÚBRICA DE EVALUACIÓN (TOTAL: 100 PUNTOS)

| Criterio de Evaluación | Ponderación | Nivel Excelente (Máximo) | Nivel Inicial (Mínimo) |
| :--- | :---: | :--- | :--- |
| **1. Modelado y Normalización** | **20 Pts** | DER impecable, cardinalidades exactas, justificación rigurosa hasta 3FN sin redundancias. | Modelo no normalizado (1FN incompleto) con entidades mal definidas. |
| **2. Calidad del Código T-SQL** | **25 Pts** | Script ejecutable sin errores, uso maestro de PK, FK, CHECK, DEFAULT y consultas JOIN avanzadas con GROUP BY. | Script con errores de sintaxis o que no respeta el orden de creación de tablas. |
| **3. Uso de Recursos Tecnológicos** | **20 Pts** | Aprovechamiento de Draw.io, db<>fiddle, repositorio GitHub con historial de commits y Trello actualizado. | No se emplearon herramientas digitales de soporte ni repositorios. |
| **4. Trabajo Colaborativo y Roles** | **20 Pts** | Evidencia contundente de sinergia entre los 3 roles, comunicación fluida y bitácoras compartidas. | Trabajo individualizado donde una sola persona realizó el proyecto. |
| **5. Informe Técnico y Creatividad** | **15 Pts** | Presentación ejecutiva corporativa, redacción impecable, diccionario visual y conclusiones estratégicas. | Informe incompleto, desordenado y sin rigor técnico. |
| **PUNTUACIÓN TOTAL** | **100 Pts** | **Rango A+ (90 - 100 Pts): Aprobado con Distinción** | **Rango D (< 60 Pts): No Aprobado** |

---

## 8. CÓMO USAR LA PLATAFORMA WEB DEL WEBQUEST

1. **Identificación Inicial:** Inicia sesión con tu Nombre Completo, Correo Electrónico y el Rol que desempeñas en la plataforma haciendo clic en **"Iniciar Sesión / Identificarse"**.
2. **Navegación:** Utiliza la barra superior para revisar los objetivos, los requerimientos de la tarea y la guía paso a paso.
3. **Copiar Código T-SQL:** En la Sección 3 (*Proceso*), haz clic en el botón **"Copiar Script SQL"** para obtener la plantilla base y pegarla en db<>fiddle.
4. **Calculadora de Rúbrica:** En la Sección 4 (*Evaluación*), evalúa el estado actual de tu proyecto haciendo clic en cada nivel para verificar si alcanzas los 100 puntos.
5. **Autoevaluación Formativa:** En la Sección 5 (*Retroalimentación*), marca los ítems completados para alcanzar el 100% en la barra de progreso.
6. **Revisión por Pares:** Completa el formulario de retroalimentación para otro equipo y copia el resumen estructurado generado.
7. **Consultas con el Docente:** Solicita la revisión presencial o virtual para los dos Checkpoints obligatorios.

---
*Documento didáctico oficial para la asignatura Didáctica de la Informática II — Posgrado en Habilitación Docente.*
