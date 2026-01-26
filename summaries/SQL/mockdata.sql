-- ============================================
-- MOCKDATA: Datos de Ejemplo para E-Commerce
-- ============================================
-- Inserta datos realistas en todas las tablas
-- ============================================

-- ============================================
-- USUARIOS (10 clientes)
-- ============================================

INSERT INTO usuarios (nombre, email, telefono, direccion, ciudad, codigo_postal) VALUES
    ('Ana García López', 'ana.garcia@email.com', '+34 612 345 678', 'Calle Mayor 15, 3º A', 'Madrid', '28001'),
    ('Luis Martínez Pérez', 'luis.martinez@email.com', '+34 623 456 789', 'Avda. Constitución 42', 'Barcelona', '08001'),
    ('Marta Rodríguez Sánchez', 'marta.rodriguez@email.com', '+34 634 567 890', 'Plaza España 8, 1º B', 'Valencia', '46001'),
    ('Pedro Fernández Gómez', 'pedro.fernandez@email.com', '+34 645 678 901', 'Calle Real 23', 'Sevilla', '41001'),
    ('Sofía López Ruiz', 'sofia.lopez@email.com', '+34 656 789 012', 'Paseo Gracia 55, 4º C', 'Barcelona', '08007'),
    ('Carlos Hernández Díaz', 'carlos.hernandez@email.com', '+34 667 890 123', 'Gran Vía 101', 'Madrid', '28013'),
    ('Laura Jiménez Moreno', 'laura.jimenez@email.com', '+34 678 901 234', 'Ronda Norte 67', 'Zaragoza', '50001'),
    ('Javier Álvarez Torres', 'javier.alvarez@email.com', '+34 689 012 345', 'Calle Sol 12, 2º D', 'Málaga', '29001'),
    ('Elena Romero Castro', 'elena.romero@email.com', '+34 690 123 456', 'Avda. Libertad 88', 'Bilbao', '48001'),
    ('David Navarro Gil', 'david.navarro@email.com', '+34 601 234 567', 'Plaza Mayor 5', 'Salamanca', '37001');

-- ============================================
-- ARTÍCULOS (30 productos en 5 categorías)
-- ============================================

-- ELECTRÓNICA (10 productos)
INSERT INTO articulos (nombre, descripcion, precio, stock, categoria, marca, imagen_url) VALUES
    ('Laptop HP Pavilion 15', 'Portátil 15.6" Intel Core i5, 8GB RAM, 256GB SSD', 799.99, 15, 'Electrónica', 'HP', 'https://ejemplo.com/laptop-hp.jpg'),
    ('iPhone 14 Pro 128GB', 'Smartphone Apple con chip A16 Bionic, cámara 48MP', 1199.99, 8, 'Electrónica', 'Apple', 'https://ejemplo.com/iphone14.jpg'),
    ('Samsung Galaxy S23', 'Smartphone Android 6.1", 128GB, 5G', 899.99, 12, 'Electrónica', 'Samsung', 'https://ejemplo.com/s23.jpg'),
    ('AirPods Pro 2ª Gen', 'Auriculares inalámbricos con cancelación de ruido', 279.99, 25, 'Electrónica', 'Apple', 'https://ejemplo.com/airpods.jpg'),
    ('Monitor LG UltraWide 34"', 'Monitor curvo 34" 3440x1440 IPS 144Hz', 549.99, 7, 'Electrónica', 'LG', 'https://ejemplo.com/monitor-lg.jpg'),
    ('Teclado Mecánico Logitech', 'Teclado gaming RGB switches mecánicos', 129.99, 20, 'Electrónica', 'Logitech', 'https://ejemplo.com/teclado.jpg'),
    ('Mouse Razer DeathAdder', 'Ratón gaming óptico 20000 DPI', 69.99, 30, 'Electrónica', 'Razer', 'https://ejemplo.com/mouse.jpg'),
    ('Tablet iPad Air 64GB', 'Tablet Apple 10.9" chip M1, WiFi', 649.99, 10, 'Electrónica', 'Apple', 'https://ejemplo.com/ipad.jpg'),
    ('Disco SSD Samsung 1TB', 'SSD NVMe M.2 1TB 7000MB/s lectura', 99.99, 40, 'Electrónica', 'Samsung', 'https://ejemplo.com/ssd.jpg'),
    ('Webcam Logitech C920', 'Cámara web Full HD 1080p con micrófono', 89.99, 18, 'Electrónica', 'Logitech', 'https://ejemplo.com/webcam.jpg');

-- ROPA (8 productos)
INSERT INTO articulos (nombre, descripcion, precio, stock, categoria, marca) VALUES
    ('Camiseta Nike Dri-FIT', 'Camiseta deportiva manga corta, varios colores', 29.99, 50, 'Ropa', 'Nike'),
    ('Jeans Levis 501 Original', 'Pantalón vaquero corte clásico, azul índigo', 89.99, 35, 'Ropa', 'Levis'),
    ('Sudadera Adidas Essentials', 'Sudadera con capucha algodón, logo bordado', 59.99, 40, 'Ropa', 'Adidas'),
    ('Zapatillas Nike Air Max', 'Zapatillas running amortiguación Air, blancas', 139.99, 22, 'Ropa', 'Nike'),
    ('Chaqueta North Face', 'Chaqueta impermeable outdoor Gore-Tex', 249.99, 12, 'Ropa', 'The North Face'),
    ('Vestido Zara Floral', 'Vestido largo estampado flores, verano', 39.99, 28, 'Ropa', 'Zara'),
    ('Camisa H&M Slim Fit', 'Camisa hombre manga larga, blanca', 24.99, 45, 'Ropa', 'H&M'),
    ('Botas Timberland', 'Botas impermeables cuero premium', 179.99, 15, 'Ropa', 'Timberland');

-- HOGAR (6 productos)
INSERT INTO articulos (nombre, descripcion, precio, stock, categoria, marca) VALUES
    ('Cafetera Nespresso Vertuo', 'Cafetera cápsulas espresso y café largo', 179.99, 20, 'Hogar', 'Nespresso'),
    ('Aspiradora Dyson V11', 'Aspiradora sin cable tecnología ciclónica', 499.99, 8, 'Hogar', 'Dyson'),
    ('Sartén Tefal Inducción 28cm', 'Sartén antiadherente apto inducción', 39.99, 35, 'Hogar', 'Tefal'),
    ('Juego Sábanas 150cm', 'Sábanas 100% algodón, varios colores', 49.99, 25, 'Hogar', 'IKEA'),
    ('Lámpara LED Philips Hue', 'Bombilla inteligente RGB controlable WiFi', 59.99, 30, 'Hogar', 'Philips'),
    ('Set Toallas Baño', 'Juego 6 toallas algodón egipcio 600g/m²', 69.99, 20, 'Hogar', 'Zara Home');

-- DEPORTES (4 productos)
INSERT INTO articulos (nombre, descripcion, precio, stock, categoria, marca) VALUES
    ('Bicicleta MTB 29"', 'Bicicleta montaña aluminio 21 velocidades', 399.99, 10, 'Deportes', 'Decathlon'),
    ('Mancuernas Ajustables 20kg', 'Par mancuernas peso ajustable 2.5-20kg', 129.99, 15, 'Deportes', 'Bowflex'),
    ('Esterilla Yoga Premium', 'Esterilla yoga 6mm antideslizante + bolsa', 34.99, 40, 'Deportes', 'Manduka'),
    ('Balón Fútbol FIFA', 'Balón oficial fútbol tamaño 5', 29.99, 50, 'Deportes', 'Adidas');

-- LIBROS (2 productos)
INSERT INTO articulos (nombre, descripcion, precio, stock, categoria, marca) VALUES
    ('Clean Code (Robert Martin)', 'Libro programación código limpio en inglés', 39.99, 25, 'Libros', 'Prentice Hall'),
    ('El Código Da Vinci', 'Novela suspense Dan Brown, tapa blanda', 12.99, 60, 'Libros', 'Planeta');

-- ============================================
-- ÓRDENES (15 pedidos con diferentes estados)
-- ============================================

INSERT INTO ordenes (usuario_id, total, estado, metodo_pago, direccion_envio, notas) VALUES
    -- Órdenes COMPLETADAS (10)
    (1, 829.98, 'entregada', 'Tarjeta crédito', 'Calle Mayor 15, 3º A, Madrid 28001', 'Entregar en portería'),
    (2, 1479.98, 'entregada', 'PayPal', 'Avda. Constitución 42, Barcelona 08001', NULL),
    (3, 89.99, 'entregada', 'Tarjeta débito', 'Plaza España 8, 1º B, Valencia 46001', 'Llamar antes de subir'),
    (4, 209.98, 'completada', 'Transferencia', 'Calle Real 23, Sevilla 41001', NULL),
    (5, 1849.97, 'entregada', 'Tarjeta crédito', 'Paseo Gracia 55, 4º C, Barcelona 08007', NULL),
    (6, 399.99, 'completada', 'PayPal', 'Gran Vía 101, Madrid 28013', 'Dejar en recepción'),
    (7, 139.98, 'entregada', 'Bizum', 'Ronda Norte 67, Zaragoza 50001', NULL),
    (8, 549.99, 'completada', 'Tarjeta crédito', 'Calle Sol 12, 2º D, Málaga 29001', NULL),
    (9, 279.98, 'entregada', 'PayPal', 'Avda. Libertad 88, Bilbao 48001', NULL),
    (10, 99.99, 'completada', 'Tarjeta débito', 'Plaza Mayor 5, Salamanca 37001', NULL),

    -- Órdenes EN PROCESO (3)
    (1, 1199.99, 'enviada', 'Tarjeta crédito', 'Calle Mayor 15, 3º A, Madrid 28001', NULL),
    (3, 179.99, 'procesando', 'PayPal', 'Plaza España 8, 1º B, Valencia 46001', NULL),
    (5, 649.99, 'enviada', 'Tarjeta crédito', 'Paseo Gracia 55, 4º C, Barcelona 08007', 'Entregar en fin de semana'),

    -- Órdenes PENDIENTES (1)
    (2, 369.97, 'pendiente', 'Transferencia', 'Avda. Constitución 42, Barcelona 08001', NULL),

    -- Orden CANCELADA (1)
    (4, 899.99, 'cancelada', 'Tarjeta crédito', 'Calle Real 23, Sevilla 41001', 'Cliente solicitó cancelación');

-- ============================================
-- ITEMS DE ÓRDENES (orden_articulos)
-- ============================================

-- Orden 1: Ana - Laptop + Mouse
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (1, 1, 1, 799.99, 799.99),    -- Laptop HP
    (1, 7, 1, 69.99, 69.99);       -- Mouse Razer
-- Total: 869.98

-- Orden 2: Luis - iPhone + AirPods
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (2, 2, 1, 1199.99, 1199.99),  -- iPhone 14 Pro
    (2, 4, 1, 279.99, 279.99);     -- AirPods Pro
-- Total: 1479.98

-- Orden 3: Marta - Jeans
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (3, 12, 1, 89.99, 89.99);      -- Jeans Levis
-- Total: 89.99

-- Orden 4: Pedro - Sudadera + Camiseta
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (4, 13, 2, 59.99, 119.98),     -- Sudadera Adidas x2
    (4, 11, 3, 29.99, 89.97);      -- Camiseta Nike x3
-- Total: 209.95

-- Orden 5: Sofía - iPhone + Zapatillas + Chaqueta
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (5, 2, 1, 1199.99, 1199.99),  -- iPhone 14 Pro
    (5, 14, 1, 139.99, 139.99),    -- Zapatillas Nike
    (5, 15, 1, 249.99, 249.99),    -- Chaqueta North Face
    (5, 4, 1, 279.99, 279.99);     -- AirPods Pro
-- Total: 1869.96

-- Orden 6: Carlos - Bicicleta MTB
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (6, 25, 1, 399.99, 399.99);    -- Bicicleta MTB
-- Total: 399.99

-- Orden 7: Laura - Esterilla + Balón
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (7, 27, 2, 34.99, 69.98),      -- Esterilla Yoga x2
    (7, 28, 1, 29.99, 29.99),      -- Balón Fútbol
    (7, 11, 2, 29.99, 59.98);      -- Camiseta Nike x2
-- Total: 159.95

-- Orden 8: Javier - Monitor LG
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (8, 5, 1, 549.99, 549.99);     -- Monitor LG
-- Total: 549.99

-- Orden 9: Elena - AirPods
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (9, 4, 1, 279.99, 279.99);     -- AirPods Pro
-- Total: 279.99

-- Orden 10: David - SSD Samsung
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (10, 9, 1, 99.99, 99.99);      -- SSD 1TB
-- Total: 99.99

-- Orden 11: Ana - iPhone (en envío)
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (11, 2, 1, 1199.99, 1199.99);  -- iPhone 14 Pro
-- Total: 1199.99

-- Orden 12: Marta - Cafetera (procesando)
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (12, 19, 1, 179.99, 179.99);   -- Cafetera Nespresso
-- Total: 179.99

-- Orden 13: Sofía - iPad (en envío)
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (13, 8, 1, 649.99, 649.99);    -- iPad Air
-- Total: 649.99

-- Orden 14: Luis - Teclado + Mouse + Webcam (pendiente)
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (14, 6, 1, 129.99, 129.99),    -- Teclado Logitech
    (14, 7, 1, 69.99, 69.99),      -- Mouse Razer
    (14, 10, 1, 89.99, 89.99);     -- Webcam
-- Total: 289.97

-- Orden 15: Pedro - Samsung S23 (cancelada)
INSERT INTO orden_articulos (orden_id, articulo_id, cantidad, precio_unitario, subtotal) VALUES
    (15, 3, 1, 899.99, 899.99);    -- Samsung Galaxy S23
-- Total: 899.99

-- ============================================
-- VERIFICACIÓN DE DATOS
-- ============================================

-- Mostrar resumen de registros insertados
SELECT 'USUARIOS' AS Tabla, COUNT(*) AS Total FROM usuarios
UNION ALL
SELECT 'ARTÍCULOS', COUNT(*) FROM articulos
UNION ALL
SELECT 'ÓRDENES', COUNT(*) FROM ordenes
UNION ALL
SELECT 'ITEMS', COUNT(*) FROM orden_articulos;

-- ============================================
-- DATOS INSERTADOS:
-- - 10 usuarios
-- - 30 artículos (Electrónica: 10, Ropa: 8, Hogar: 6, Deportes: 4, Libros: 2)
-- - 15 órdenes (Entregadas: 6, Completadas: 4, Enviadas: 2, Procesando: 1, Pendientes: 1, Canceladas: 1)
-- - 28 items en órdenes
-- ============================================
