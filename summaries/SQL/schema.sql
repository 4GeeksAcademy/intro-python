-- ============================================
-- SCHEMA: Base de Datos E-Commerce
-- ============================================
-- Tablas: usuarios, articulos, ordenes, orden_articulos
-- Relaciones:
--   - usuarios (1) → (M) ordenes
--   - articulos (M) ← → (M) ordenes (a través de orden_articulos)
-- ============================================

-- Eliminar tablas si existen (orden inverso por foreign keys)
DROP TABLE IF EXISTS orden_articulos;
DROP TABLE IF EXISTS ordenes;
DROP TABLE IF EXISTS articulos;
DROP TABLE IF EXISTS usuarios;

-- ============================================
-- TABLA: usuarios
-- ============================================
-- Almacena información de los clientes
-- ============================================

CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT,
    ciudad VARCHAR(50),
    codigo_postal VARCHAR(10),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT 1,
    CHECK (email LIKE '%@%')  -- Validación básica de email
);

-- Índice para búsquedas rápidas por email
CREATE INDEX idx_usuarios_email ON usuarios(email);

-- ============================================
-- TABLA: articulos
-- ============================================
-- Catálogo de productos disponibles
-- ============================================

CREATE TABLE articulos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    categoria VARCHAR(50) NOT NULL,
    marca VARCHAR(50),
    imagen_url VARCHAR(255),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT 1,
    CHECK (precio >= 0),           -- Precio no negativo
    CHECK (stock >= 0),            -- Stock no negativo
    CHECK (categoria IN (
        'Electrónica',
        'Ropa',
        'Hogar',
        'Deportes',
        'Libros',
        'Juguetes',
        'Alimentos'
    ))
);

-- Índices para búsquedas frecuentes
CREATE INDEX idx_articulos_categoria ON articulos(categoria);
CREATE INDEX idx_articulos_precio ON articulos(precio);

-- ============================================
-- TABLA: ordenes
-- ============================================
-- Pedidos realizados por los usuarios
-- ============================================

CREATE TABLE ordenes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente',
    metodo_pago VARCHAR(50),
    direccion_envio TEXT,
    notas TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (total >= 0),
    CHECK (estado IN (
        'pendiente',
        'procesando',
        'enviada',
        'entregada',
        'completada',
        'cancelada'
    )),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Índices para consultas frecuentes
CREATE INDEX idx_ordenes_usuario ON ordenes(usuario_id);
CREATE INDEX idx_ordenes_estado ON ordenes(estado);
CREATE INDEX idx_ordenes_fecha ON ordenes(fecha_creacion);

-- ============================================
-- TABLA: orden_articulos
-- ============================================
-- Tabla intermedia (junction table) para relación M:M
-- entre ordenes y articulos
-- ============================================

CREATE TABLE orden_articulos (
    orden_id INTEGER NOT NULL,
    articulo_id INTEGER NOT NULL,
    cantidad INTEGER NOT NULL DEFAULT 1,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    CHECK (cantidad > 0),
    CHECK (precio_unitario >= 0),
    PRIMARY KEY (orden_id, articulo_id),  -- Clave compuesta
    FOREIGN KEY (orden_id) REFERENCES ordenes(id) ON DELETE CASCADE,
    FOREIGN KEY (articulo_id) REFERENCES articulos(id) ON DELETE RESTRICT
);

-- ============================================
-- TRIGGERS
-- ============================================
-- Calcular subtotal automáticamente
-- ============================================

CREATE TRIGGER calcular_subtotal
BEFORE INSERT ON orden_articulos
FOR EACH ROW
BEGIN
    UPDATE orden_articulos
    SET subtotal = NEW.cantidad * NEW.precio_unitario
    WHERE orden_id = NEW.orden_id AND articulo_id = NEW.articulo_id;
END;

-- ============================================
-- VISTAS
-- ============================================
-- Vistas útiles para consultas frecuentes
-- ============================================

-- Vista: Ordenes con información del usuario
CREATE VIEW vista_ordenes_completas AS
SELECT
    o.id AS orden_id,
    o.fecha_creacion,
    o.total,
    o.estado,
    u.id AS usuario_id,
    u.nombre AS usuario_nombre,
    u.email AS usuario_email,
    u.telefono AS usuario_telefono
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id;

-- Vista: Detalle completo de órdenes con items
CREATE VIEW vista_detalle_ordenes AS
SELECT
    o.id AS orden_id,
    o.fecha_creacion AS fecha_orden,
    o.total AS total_orden,
    o.estado,
    u.nombre AS cliente,
    u.email,
    a.id AS articulo_id,
    a.nombre AS articulo,
    a.categoria,
    oa.cantidad,
    oa.precio_unitario,
    oa.subtotal
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
INNER JOIN orden_articulos oa ON o.id = oa.orden_id
INNER JOIN articulos a ON oa.articulo_id = a.id;

-- Vista: Stock bajo (productos con menos de 10 unidades)
CREATE VIEW vista_stock_bajo AS
SELECT
    id,
    nombre,
    categoria,
    stock,
    precio
FROM articulos
WHERE stock < 10 AND activo = 1
ORDER BY stock ASC;

-- ============================================
-- COMENTARIOS FINALES
-- ============================================
-- Para poblar la base de datos con datos de ejemplo:
--   sqlite3 ecommerce.db < mockdata.sql
--
-- Para abrir en DB Browser:
--   1. Instalar: https://sqlitebrowser.org/dl/
--   2. Abrir archivo: ecommerce.db
-- ============================================
