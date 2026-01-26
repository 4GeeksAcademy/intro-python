# Guía Completa de SQL

## Índice
1. [SQL vs NoSQL](#sql-vs-nosql)
2. [Conceptos Fundamentales](#conceptos-fundamentales)
3. [Sintaxis SQL](#sintaxis-sql)
4. [Integridad de Datos](#integridad-de-datos)
5. [Transacciones](#transacciones)
6. [Base de Datos de Ejemplo](#base-de-datos-de-ejemplo)

---

## SQL vs NoSQL

### ¿Qué es SQL?

**SQL (Structured Query Language)** es un lenguaje estándar para gestionar y manipular bases de datos relacionales. Las bases de datos SQL organizan los datos en **tablas** con esquemas predefinidos, donde cada fila representa un registro y cada columna un campo.

**Características principales:**
- Estructura de datos **relacional** (tablas relacionadas entre sí)
- Esquema **rígido y predefinido**
- Transacciones **ACID** (Atomicidad, Consistencia, Aislamiento, Durabilidad)
- Escalado **vertical** (más potencia al servidor)
- Consultas con **lenguaje SQL estándar**

### ¿Qué es NoSQL?

**NoSQL (Not Only SQL)** es una categoría de bases de datos que NO utilizan el modelo relacional tradicional. Están diseñadas para ser flexibles, escalables horizontalmente y manejar grandes volúmenes de datos no estructurados.

**Características principales:**
- Estructura de datos **flexible** (documentos, clave-valor, grafos, columnas)
- Esquema **dinámico** (sin estructura fija)
- Eventualmente **consistente** (no siempre ACID)
- Escalado **horizontal** (más servidores)
- Consultas específicas según el tipo de base de datos

---

## Ejemplos de Bases de Datos

### Bases de Datos SQL

| Base de Datos | Tipo | Uso Común |
|--------------|------|-----------|
| **MySQL** | Relacional open-source | Aplicaciones web, WordPress, sistemas empresariales |
| **PostgreSQL** | Relacional avanzada | Aplicaciones complejas, análisis de datos, GIS |
| **SQLite** | Relacional embebida | Aplicaciones móviles, aplicaciones de escritorio |
| **Microsoft SQL Server** | Relacional empresarial | Aplicaciones .NET, sistemas corporativos |
| **Oracle Database** | Relacional empresarial | Grandes corporaciones, sistemas bancarios |
| **MariaDB** | Relacional open-source | Fork de MySQL, aplicaciones web modernas |

### Bases de Datos NoSQL

| Base de Datos | Tipo | Modelo de Datos | Uso Común |
|--------------|------|-----------------|-----------|
| **MongoDB** | Documento | JSON/BSON | APIs REST, aplicaciones web, catálogos |
| **Redis** | Clave-Valor | Key-Value pairs | Caché, sesiones, colas de mensajes |
| **Cassandra** | Columnar | Wide-column store | IoT, logs, análisis en tiempo real |
| **Neo4j** | Grafos | Nodos y relaciones | Redes sociales, recomendaciones, fraude |
| **DynamoDB** | Documento/KV | JSON | Aplicaciones serverless en AWS |
| **Elasticsearch** | Documento | JSON invertido | Búsqueda full-text, logs, análisis |
| **CouchDB** | Documento | JSON | Aplicaciones offline-first, móviles |

---

## Ventajas: SQL vs NoSQL

### Ventajas de SQL

✅ **Integridad de datos garantizada**
- Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK)
- Transacciones ACID
- Validación a nivel de base de datos

✅ **Relaciones complejas**
- JOINs eficientes entre tablas
- Normalización de datos (evita duplicados)
- Consultas complejas con subconsultas

✅ **Estandarización**
- Lenguaje SQL estándar (transferible entre motores)
- Amplia documentación y comunidad
- Herramientas maduras de administración

✅ **Consistencia**
- Los datos siempre están en estado válido
- No hay duplicados ni inconsistencias
- Ideal para datos críticos (finanzas, inventarios)

✅ **Análisis y reportes**
- Agregaciones complejas (SUM, AVG, GROUP BY)
- Consultas analíticas potentes
- Integración con herramientas BI

### Ventajas de NoSQL

✅ **Flexibilidad de esquema**
- No necesitas definir estructura de antemano
- Fácil agregar/quitar campos
- Ideal para datos cambiantes o no estructurados

✅ **Escalabilidad horizontal**
- Agregar más servidores fácilmente
- Distribución geográfica de datos
- Manejo de petabytes de datos

✅ **Rendimiento en lectura/escritura**
- Muy rápido para operaciones simples
- Sin overhead de JOINs
- Optimizado para casos de uso específicos

✅ **Desarrollo ágil**
- Cambios de esquema sin migraciones
- Prototipado rápido
- Iteración veloz

✅ **Manejo de datos no estructurados**
- Documentos JSON complejos
- Datos jerárquicos
- Logs, sensores, redes sociales

### ¿Cuándo usar SQL?

- Datos **estructurados** con relaciones claras
- Necesitas **transacciones ACID** (bancos, e-commerce)
- **Integridad de datos** es crítica
- Consultas **complejas** con múltiples JOINs
- Aplicaciones **tradicionales** (ERP, CRM)
- Reportes y **análisis** de datos

**Ejemplos:** Sistema bancario, gestión de inventarios, facturación, reservas de hoteles

### ¿Cuándo usar NoSQL?

- Datos **no estructurados** o semi-estructurados
- Necesitas **escalabilidad horizontal** masiva
- **Alto volumen** de lecturas/escrituras
- Esquema **cambiante** frecuentemente
- Aplicaciones **real-time** (chats, streams)
- **Prototipado rápido**

**Ejemplos:** Redes sociales, IoT, catálogos de productos, logs, análisis en tiempo real

---

## Conceptos Fundamentales

### 1. Tablas

Una **tabla** es la estructura básica de una base de datos SQL. Es una colección de datos organizados en filas y columnas.

```sql
-- Ejemplo de tabla usuarios
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    email VARCHAR(100),
    fecha_registro DATE
);
```

**Características:**
- Nombre único en la base de datos
- Esquema definido (columnas con tipos de datos)
- Puede tener 0 o más filas
- Estructura rectangular (todas las filas tienen las mismas columnas)

**Visualización:**

| id | nombre | email | fecha_registro |
|----|--------|-------|----------------|
| 1 | Ana | ana@email.com | 2024-01-15 |
| 2 | Luis | luis@email.com | 2024-01-20 |

### 2. Filas (Registros)

Una **fila** (también llamada registro, tupla o record) representa una instancia única de datos en la tabla.

```sql
-- Insertar una fila
INSERT INTO usuarios (id, nombre, email, fecha_registro)
VALUES (1, 'Ana García', 'ana@email.com', '2024-01-15');
```

**Características:**
- Cada fila es única (identificada por PRIMARY KEY)
- Contiene valores para todas las columnas (o NULL si se permite)
- Representa una entidad completa (un usuario, un producto, una orden)

### 3. Columnas (Campos)

Una **columna** (también llamada campo o atributo) define un tipo específico de información que se almacena en la tabla.

```sql
-- Columna 'email' con restricciones
ALTER TABLE usuarios
ADD COLUMN email VARCHAR(100) UNIQUE NOT NULL;
```

**Características:**
- Nombre único dentro de la tabla
- Tipo de dato definido (INT, VARCHAR, DATE, etc.)
- Puede tener restricciones (NOT NULL, UNIQUE, DEFAULT)
- Todas las filas tienen el mismo conjunto de columnas

### 4. Relaciones entre Tablas

Las relaciones permiten conectar datos entre diferentes tablas, evitando duplicación y manteniendo integridad.

#### **Relación Uno a Uno (1:1)**

Cada registro en la Tabla A se relaciona con exactamente **un** registro en la Tabla B.

**Ejemplo:** Un usuario tiene un solo perfil extendido.

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE perfiles (
    id INT PRIMARY KEY,
    usuario_id INT UNIQUE,  -- UNIQUE garantiza 1:1
    biografia TEXT,
    avatar_url VARCHAR(255),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

**Diagrama:**
```
usuarios (1) ←→ (1) perfiles
```

**Uso:** Separar datos poco usados o muy grandes (biografía, configuraciones extendidas).

#### **Relación Uno a Muchos (1:M)**

Cada registro en la Tabla A puede relacionarse con **varios** registros en la Tabla B, pero cada registro en B pertenece a **un solo** registro en A.

**Ejemplo:** Un usuario puede tener múltiples órdenes.

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nombre VARCHAR(100)
);

CREATE TABLE ordenes (
    id INT PRIMARY KEY,
    usuario_id INT,  -- Sin UNIQUE, permite múltiples órdenes
    total DECIMAL(10,2),
    fecha DATE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

**Diagrama:**
```
usuarios (1) ←→ (M) ordenes
```

**Relación:** Un usuario → Muchas órdenes | Una orden → Un usuario

**Uso:** La relación más común en bases de datos (clientes-pedidos, categorías-productos, autores-libros).

#### **Relación Muchos a Muchos (M:M)**

Cada registro en la Tabla A puede relacionarse con **varios** registros en la Tabla B, y viceversa.

**Ejemplo:** Una orden puede tener múltiples artículos, y un artículo puede estar en múltiples órdenes.

```sql
CREATE TABLE ordenes (
    id INT PRIMARY KEY,
    usuario_id INT,
    fecha DATE
);

CREATE TABLE articulos (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    precio DECIMAL(10,2)
);

-- Tabla intermedia (junction table)
CREATE TABLE orden_articulos (
    orden_id INT,
    articulo_id INT,
    cantidad INT,
    precio_unitario DECIMAL(10,2),
    PRIMARY KEY (orden_id, articulo_id),  -- Clave compuesta
    FOREIGN KEY (orden_id) REFERENCES ordenes(id),
    FOREIGN KEY (articulo_id) REFERENCES articulos(id)
);
```

**Diagrama:**
```
ordenes (M) ←→ orden_articulos ←→ (M) articulos
```

**Relación:** Una orden → Muchos artículos | Un artículo → Muchas órdenes

**Uso:** Productos-categorías, estudiantes-cursos, actores-películas.

---

## Sintaxis SQL

### CREATE (Crear)

Crea nuevas estructuras en la base de datos (tablas, índices, vistas).

#### Crear tabla básica

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    email VARCHAR(100)
);
```

#### Crear tabla con restricciones

```sql
CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),
    stock INT DEFAULT 0,
    categoria ENUM('Electrónica', 'Ropa', 'Hogar', 'Deportes'),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);
```

#### Crear tabla con foreign keys

```sql
CREATE TABLE ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado ENUM('pendiente', 'procesando', 'completada', 'cancelada') DEFAULT 'pendiente',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
```

### ALTER (Modificar)

Modifica la estructura de una tabla existente.

#### Agregar columna

```sql
ALTER TABLE usuarios
ADD COLUMN telefono VARCHAR(20);
```

#### Agregar columna con restricciones

```sql
ALTER TABLE usuarios
ADD COLUMN fecha_nacimiento DATE NOT NULL DEFAULT '2000-01-01';
```

#### Modificar columna

```sql
ALTER TABLE usuarios
MODIFY COLUMN email VARCHAR(150) NOT NULL;
```

#### Eliminar columna

```sql
ALTER TABLE usuarios
DROP COLUMN telefono;
```

#### Agregar foreign key

```sql
ALTER TABLE ordenes
ADD CONSTRAINT fk_usuario
FOREIGN KEY (usuario_id) REFERENCES usuarios(id);
```

#### Agregar índice

```sql
ALTER TABLE usuarios
ADD INDEX idx_email (email);
```

### DROP (Eliminar)

Elimina estructuras de la base de datos **permanentemente**.

⚠️ **¡CUIDADO!** DROP elimina datos de forma irreversible.

#### Eliminar tabla

```sql
DROP TABLE usuarios;
```

#### Eliminar tabla si existe (sin error)

```sql
DROP TABLE IF EXISTS usuarios;
```

#### Eliminar base de datos completa

```sql
DROP DATABASE mi_base_datos;
```

#### Eliminar índice

```sql
ALTER TABLE usuarios
DROP INDEX idx_email;
```

### SELECT (Consultar)

Recupera datos de una o más tablas.

#### SELECT básico

```sql
-- Obtener todas las columnas
SELECT * FROM usuarios;

-- Obtener columnas específicas
SELECT nombre, email FROM usuarios;
```

#### WHERE (Filtrar)

```sql
-- Usuarios con id específico
SELECT * FROM usuarios WHERE id = 1;

-- Usuarios registrados después de una fecha
SELECT * FROM usuarios WHERE fecha_registro > '2024-01-01';

-- Múltiples condiciones (AND)
SELECT * FROM articulos WHERE precio > 100 AND stock > 0;

-- Múltiples condiciones (OR)
SELECT * FROM articulos WHERE categoria = 'Electrónica' OR categoria = 'Deportes';

-- Búsqueda de texto (LIKE)
SELECT * FROM usuarios WHERE nombre LIKE '%García%';

-- Valores en lista (IN)
SELECT * FROM articulos WHERE categoria IN ('Electrónica', 'Ropa');
```

#### ORDER BY (Ordenar)

```sql
-- Ascendente (por defecto)
SELECT * FROM articulos ORDER BY precio;

-- Descendente
SELECT * FROM articulos ORDER BY precio DESC;

-- Múltiples columnas
SELECT * FROM usuarios ORDER BY fecha_registro DESC, nombre ASC;
```

#### LIMIT (Limitar resultados)

```sql
-- Primeros 10 usuarios
SELECT * FROM usuarios LIMIT 10;

-- Paginación (saltar 10, tomar 10)
SELECT * FROM usuarios LIMIT 10 OFFSET 10;
```

#### Agregaciones

```sql
-- Contar usuarios
SELECT COUNT(*) FROM usuarios;

-- Precio promedio
SELECT AVG(precio) FROM articulos;

-- Precio más alto
SELECT MAX(precio) FROM articulos;

-- Suma total de stock
SELECT SUM(stock) FROM articulos;
```

#### GROUP BY (Agrupar)

```sql
-- Contar artículos por categoría
SELECT categoria, COUNT(*) AS total
FROM articulos
GROUP BY categoria;

-- Precio promedio por categoría
SELECT categoria, AVG(precio) AS precio_promedio
FROM articulos
GROUP BY categoria;

-- Filtrar grupos con HAVING
SELECT categoria, COUNT(*) AS total
FROM articulos
GROUP BY categoria
HAVING total > 5;
```

#### JOINs (Unir tablas)

```sql
-- INNER JOIN (solo registros coincidentes)
SELECT usuarios.nombre, ordenes.total, ordenes.fecha_creacion
FROM usuarios
INNER JOIN ordenes ON usuarios.id = ordenes.usuario_id;

-- LEFT JOIN (todos los usuarios, con o sin órdenes)
SELECT usuarios.nombre, COUNT(ordenes.id) AS total_ordenes
FROM usuarios
LEFT JOIN ordenes ON usuarios.id = ordenes.usuario_id
GROUP BY usuarios.id;

-- Consulta compleja con múltiples JOINs
SELECT
    usuarios.nombre,
    ordenes.id AS orden_id,
    articulos.nombre AS articulo,
    orden_articulos.cantidad,
    orden_articulos.precio_unitario
FROM usuarios
INNER JOIN ordenes ON usuarios.id = ordenes.usuario_id
INNER JOIN orden_articulos ON ordenes.id = orden_articulos.orden_id
INNER JOIN articulos ON orden_articulos.articulo_id = articulos.id
WHERE usuarios.id = 1;
```

### INSERT (Insertar)

Agrega nuevas filas a una tabla.

#### INSERT básico

```sql
INSERT INTO usuarios (nombre, email, fecha_registro)
VALUES ('Ana García', 'ana@email.com', '2024-01-15');
```

#### INSERT múltiples filas

```sql
INSERT INTO usuarios (nombre, email, fecha_registro) VALUES
    ('Luis Pérez', 'luis@email.com', '2024-01-16'),
    ('Marta López', 'marta@email.com', '2024-01-17'),
    ('Pedro Ruiz', 'pedro@email.com', '2024-01-18');
```

#### INSERT con AUTO_INCREMENT

```sql
-- No especificamos 'id' porque es AUTO_INCREMENT
INSERT INTO articulos (nombre, precio, stock, categoria)
VALUES ('Laptop HP', 799.99, 15, 'Electrónica');
```

#### INSERT desde SELECT

```sql
-- Copiar usuarios a tabla de respaldo
INSERT INTO usuarios_respaldo
SELECT * FROM usuarios WHERE fecha_registro < '2023-01-01';
```

### UPDATE (Actualizar)

Modifica datos existentes en una tabla.

⚠️ **¡IMPORTANTE!** Siempre usa WHERE o actualizarás TODAS las filas.

#### UPDATE básico

```sql
UPDATE usuarios
SET email = 'nuevo@email.com'
WHERE id = 1;
```

#### UPDATE múltiples columnas

```sql
UPDATE articulos
SET precio = 899.99, stock = 20
WHERE id = 5;
```

#### UPDATE con cálculos

```sql
-- Incrementar precio 10%
UPDATE articulos
SET precio = precio * 1.10
WHERE categoria = 'Electrónica';
```

#### UPDATE con JOIN

```sql
-- Marcar órdenes antiguas como completadas
UPDATE ordenes
SET estado = 'completada'
WHERE fecha_creacion < '2023-01-01' AND estado = 'procesando';
```

### DELETE (Eliminar)

Elimina filas de una tabla.

⚠️ **¡IMPORTANTE!** Siempre usa WHERE o eliminarás TODAS las filas.

#### DELETE básico

```sql
DELETE FROM usuarios
WHERE id = 5;
```

#### DELETE con condiciones

```sql
-- Eliminar órdenes canceladas antiguas
DELETE FROM ordenes
WHERE estado = 'cancelada' AND fecha_creacion < '2023-01-01';
```

#### DELETE todo (vaciar tabla)

```sql
-- Elimina todas las filas (lento, registra cada eliminación)
DELETE FROM tabla_temporal;

-- Mejor opción para vaciar tabla (rápido, reinicia AUTO_INCREMENT)
TRUNCATE TABLE tabla_temporal;
```

---

## Integridad de Datos

La **integridad de datos** garantiza que los datos sean precisos, consistentes y confiables mediante restricciones (constraints).

### PRIMARY KEY (Clave Primaria)

Identifica **únicamente** cada fila en una tabla. No puede ser NULL ni repetirse.

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY,  -- Forma simple
    nombre VARCHAR(100)
);

-- O con AUTO_INCREMENT
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100)
);

-- Clave primaria compuesta
CREATE TABLE orden_articulos (
    orden_id INT,
    articulo_id INT,
    cantidad INT,
    PRIMARY KEY (orden_id, articulo_id)
);
```

**Reglas:**
- Solo **una** PRIMARY KEY por tabla
- Valores **únicos** y **NOT NULL** automáticamente
- Crea un **índice** automático para búsquedas rápidas

### FOREIGN KEY (Clave Foránea)

Establece una relación entre dos tablas, garantizando **integridad referencial**.

```sql
CREATE TABLE ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    total DECIMAL(10,2),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

#### Acciones en CASCADE

```sql
CREATE TABLE ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE      -- Eliminar órdenes si se elimina usuario
        ON UPDATE CASCADE      -- Actualizar usuario_id si cambia en usuarios
);
```

**Opciones:**
- `CASCADE`: Propaga el cambio a las filas relacionadas
- `SET NULL`: Establece NULL en la columna foránea
- `RESTRICT`: Rechaza la operación si hay filas relacionadas (por defecto)
- `NO ACTION`: Igual que RESTRICT

**Ejemplo completo:**

```sql
CREATE TABLE orden_articulos (
    orden_id INT,
    articulo_id INT,
    cantidad INT,
    PRIMARY KEY (orden_id, articulo_id),
    FOREIGN KEY (orden_id) REFERENCES ordenes(id)
        ON DELETE CASCADE,  -- Si se elimina la orden, eliminar items
    FOREIGN KEY (articulo_id) REFERENCES articulos(id)
        ON DELETE RESTRICT  -- No permitir eliminar artículo si está en una orden
);
```

### UNIQUE (Columnas Únicas)

Garantiza que no haya valores duplicados en una columna.

```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,  -- Cada email es único
    nombre VARCHAR(100)
);

-- UNIQUE compuesto (combinación única)
CREATE TABLE inscripciones (
    estudiante_id INT,
    curso_id INT,
    UNIQUE (estudiante_id, curso_id)  -- Un estudiante no puede inscribirse dos veces en el mismo curso
);
```

**Diferencia con PRIMARY KEY:**
- UNIQUE permite **un valor NULL** (PRIMARY KEY no)
- Puedes tener **múltiples columnas UNIQUE** (solo una PRIMARY KEY)

### NOT NULL (No Nulo)

Obliga a que la columna tenga siempre un valor (no puede ser NULL).

```sql
CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,  -- Obligatorio
    descripcion TEXT,              -- Opcional (puede ser NULL)
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
);
```

### DEFAULT (Valores por Defecto)

Asigna un valor automático si no se proporciona uno al insertar.

```sql
CREATE TABLE ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);
```

**Valores comunes:**
- Números: `DEFAULT 0`
- Texto: `DEFAULT 'valor'`
- Booleanos: `DEFAULT TRUE`
- Fechas: `DEFAULT CURRENT_TIMESTAMP`

### CHECK (Validaciones)

Valida que los datos cumplan una condición específica.

```sql
CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),  -- Precio no negativo
    stock INT CHECK (stock >= 0),                       -- Stock no negativo
    descuento DECIMAL(5,2) CHECK (descuento BETWEEN 0 AND 100)  -- Descuento 0-100%
);

-- CHECK con nombre
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    edad INT,
    CONSTRAINT chk_edad_valida CHECK (edad >= 18 AND edad <= 120)
);
```

### ENUM (Valores Enumerados)

Restringe los valores a una lista predefinida.

```sql
CREATE TABLE ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    estado ENUM('pendiente', 'procesando', 'enviada', 'entregada', 'cancelada') DEFAULT 'pendiente'
);

CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    categoria ENUM('Electrónica', 'Ropa', 'Hogar', 'Deportes', 'Libros') NOT NULL
);
```

**Ventajas:**
- Almacenamiento eficiente (internamente usa números)
- Validación automática de valores
- Fácil de leer en consultas

**Desventajas:**
- Cambiar valores ENUM requiere ALTER TABLE
- Mejor usar tabla de referencia para valores muy dinámicos

### Resumen de Constraints

```sql
CREATE TABLE ejemplo_completo (
    -- PRIMARY KEY (único, no nulo, un solo valor por tabla)
    id INT AUTO_INCREMENT PRIMARY KEY,

    -- UNIQUE (valores únicos, permite un NULL)
    email VARCHAR(100) UNIQUE NOT NULL,

    -- NOT NULL (obligatorio)
    nombre VARCHAR(100) NOT NULL,

    -- DEFAULT (valor por defecto)
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- CHECK (validación personalizada)
    edad INT CHECK (edad >= 18),
    precio DECIMAL(10,2) CHECK (precio > 0),

    -- ENUM (valores predefinidos)
    categoria ENUM('A', 'B', 'C') DEFAULT 'A',

    -- FOREIGN KEY (relación con otra tabla)
    categoria_id INT,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE SET NULL
);
```

---

## Transacciones

Una **transacción** es un conjunto de operaciones SQL que se ejecutan como una **unidad atómica**: todas tienen éxito o todas fallan.

### Propiedades ACID

- **Atomicidad**: Todo o nada (si una operación falla, todas se revierten)
- **Consistencia**: Los datos pasan de un estado válido a otro estado válido
- **Aislamiento**: Las transacciones concurrentes no interfieren entre sí
- **Durabilidad**: Una vez confirmada, los cambios son permanentes

### Sintaxis Básica

```sql
-- Iniciar transacción
START TRANSACTION;

-- O también:
BEGIN;

-- Ejecutar operaciones
INSERT INTO usuarios (nombre, email) VALUES ('Ana', 'ana@email.com');
UPDATE cuentas SET saldo = saldo - 100 WHERE usuario_id = 1;

-- Confirmar cambios (hacer permanentes)
COMMIT;

-- O cancelar cambios (revertir todo)
ROLLBACK;
```

### Ejemplo Práctico: Transferencia Bancaria

```sql
START TRANSACTION;

-- Restar 500 de la cuenta de Ana
UPDATE cuentas SET saldo = saldo - 500 WHERE usuario_id = 1;

-- Sumar 500 a la cuenta de Luis
UPDATE cuentas SET saldo = saldo + 500 WHERE usuario_id = 2;

-- Si ambas operaciones fueron exitosas, confirmar
COMMIT;

-- Si hubo algún error, revertir todo
-- ROLLBACK;
```

**Sin transacción:** Si falla el segundo UPDATE, Ana pierde $500 pero Luis no los recibe.

**Con transacción:** Si falla cualquier operación, ambas se revierten (ninguna cuenta cambia).

### Ejemplo: Crear una Orden con Items

```sql
START TRANSACTION;

-- 1. Crear la orden
INSERT INTO ordenes (usuario_id, total, estado)
VALUES (1, 1599.98, 'pendiente');

-- Obtener el ID de la orden recién creada
SET @orden_id = LAST_INSERT_ID();

-- 2. Agregar items a la orden
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario) VALUES
    (@orden_id, 5, 1, 799.99),
    (@orden_id, 12, 2, 399.99);

-- 3. Reducir stock de los artículos
UPDATE articulos SET stock = stock - 1 WHERE id = 5;
UPDATE articulos SET stock = stock - 2 WHERE id = 12;

-- Si todo está bien, confirmar
COMMIT;

-- Si algo falla (stock insuficiente, etc.), revertir
-- ROLLBACK;
```

### Transacciones con Manejo de Errores (en Procedimientos)

```sql
DELIMITER //

CREATE PROCEDURE crear_orden(
    IN p_usuario_id INT,
    IN p_articulo_id INT,
    IN p_cantidad INT
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        -- Si hay error, revertir
        ROLLBACK;
        SELECT 'Error: Transacción revertida' AS resultado;
    END;

    START TRANSACTION;

    -- Verificar stock
    IF (SELECT stock FROM articulos WHERE id = p_articulo_id) < p_cantidad THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stock insuficiente';
    END IF;

    -- Crear orden
    INSERT INTO ordenes (usuario_id, total)
    VALUES (p_usuario_id, (SELECT precio * p_cantidad FROM articulos WHERE id = p_articulo_id));

    -- Reducir stock
    UPDATE articulos SET stock = stock - p_cantidad WHERE id = p_articulo_id;

    COMMIT;
    SELECT 'Orden creada exitosamente' AS resultado;
END //

DELIMITER ;
```

### ¿Cuándo usar Transacciones?

✅ **Usar transacciones cuando:**
- Operaciones financieras (transferencias, pagos)
- Crear registros relacionados (orden + items)
- Actualizar múltiples tablas relacionadas
- Operaciones que deben ser atómicas (todo o nada)

❌ **No necesitas transacciones para:**
- Consultas SELECT (solo lectura)
- INSERT/UPDATE/DELETE simples y aislados
- Operaciones que pueden fallar sin consecuencias

---

## Base de Datos de Ejemplo

### Esquema de la Base de Datos

Vamos a crear una base de datos de **e-commerce** con:
- **usuarios**: Clientes de la tienda
- **articulos**: Productos a la venta
- **ordenes**: Pedidos realizados
- **orden_articulos**: Items en cada pedido (tabla intermedia M:M)

### Diagrama de Relaciones

```
usuarios (1) ──────< (M) ordenes
                         |
                         |
                         M
                   orden_articulos
                         M
                         |
                         |
articulos (1) ──────< (M) orden_articulos
```

**Relaciones:**
- `usuarios` → `ordenes`: **1:M** (un usuario puede tener muchas órdenes)
- `ordenes` → `orden_articulos`: **1:M** (una orden puede tener muchos items)
- `articulos` → `orden_articulos`: **1:M** (un artículo puede estar en muchos items)
- `ordenes` ↔ `articulos`: **M:M** (a través de `orden_articulos`)

---

## Instalación y Configuración

### Próximos Pasos

1. **Instalar SQLite** (base de datos embebida, no requiere servidor)
2. **Crear la base de datos** con el esquema completo
3. **Poblar con datos de ejemplo** (mock data)
4. **Instalar DB Browser for SQLite** (interfaz gráfica)
5. **Ejecutar consultas de ejemplo**

Los scripts SQL y las instrucciones de instalación se encuentran en los archivos adjuntos de esta carpeta.

---

## Recursos Adicionales

- **Documentación oficial:** [MySQL Docs](https://dev.mysql.com/doc/), [PostgreSQL Docs](https://www.postgresql.org/docs/)
- **Tutoriales interactivos:** [SQLZoo](https://sqlzoo.net/), [SQLBolt](https://sqlbolt.com/)
- **Practice:** [LeetCode SQL](https://leetcode.com/problemset/database/), [HackerRank SQL](https://www.hackerrank.com/domains/sql)
