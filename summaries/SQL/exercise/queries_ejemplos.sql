-- ============================================
-- CONSULTAS SQL DE EJEMPLO
-- ============================================
-- Ejemplos prácticos basados en la BD de e-commerce
-- ============================================

-- ============================================
-- CONSULTAS BÁSICAS (SELECT)
-- ============================================

-- 1. Obtener todos los usuarios
SELECT * FROM usuarios;

-- 2. Obtener solo nombre y email de usuarios
SELECT nombre, email FROM usuarios;

-- 3. Usuarios de Madrid
SELECT * FROM usuarios WHERE ciudad = 'Madrid';

-- 4. Usuarios registrados en 2024
SELECT nombre, email, fecha_registro
FROM usuarios
WHERE fecha_registro >= '2024-01-01';

-- 5. Usuarios con email de gmail
SELECT nombre, email
FROM usuarios
WHERE email LIKE '%@gmail.com';

-- ============================================
-- CONSULTAS CON ORDENAMIENTO
-- ============================================

-- 6. Artículos ordenados por precio (menor a mayor)
SELECT nombre, precio, categoria
FROM articulos
ORDER BY precio ASC;

-- 7. Artículos más caros primero
SELECT nombre, precio, stock
FROM articulos
ORDER BY precio DESC
LIMIT 10;

-- 8. Usuarios ordenados por fecha de registro (más recientes primero)
SELECT nombre, email, fecha_registro
FROM usuarios
ORDER BY fecha_registro DESC;

-- ============================================
-- CONSULTAS CON AGREGACIONES
-- ============================================

-- 9. Total de usuarios registrados
SELECT COUNT(*) AS total_usuarios FROM usuarios;

-- 10. Total de artículos por categoría
SELECT categoria, COUNT(*) AS total_articulos
FROM articulos
GROUP BY categoria
ORDER BY total_articulos DESC;

-- 11. Precio promedio por categoría
SELECT categoria, ROUND(AVG(precio), 2) AS precio_promedio
FROM articulos
GROUP BY categoria;

-- 12. Artículo más caro y más barato
SELECT MAX(precio) AS mas_caro, MIN(precio) AS mas_barato FROM articulos;

-- 13. Stock total de todos los artículos
SELECT SUM(stock) AS stock_total FROM articulos;

-- 14. Total de órdenes por estado
SELECT estado, COUNT(*) AS total
FROM ordenes
GROUP BY estado;

-- 15. Ingresos totales por estado de orden
SELECT estado, ROUND(SUM(total), 2) AS ingresos
FROM ordenes
GROUP BY estado
ORDER BY ingresos DESC;

-- ============================================
-- CONSULTAS CON FILTROS AVANZADOS
-- ============================================

-- 16. Artículos de Electrónica con precio entre 100 y 500
SELECT nombre, precio, stock
FROM articulos
WHERE categoria = 'Electrónica'
  AND precio BETWEEN 100 AND 500
ORDER BY precio;

-- 17. Artículos con stock bajo (menos de 10 unidades)
SELECT nombre, categoria, stock, precio
FROM articulos
WHERE stock < 10
ORDER BY stock ASC;

-- 18. Artículos de Apple o Samsung
SELECT nombre, marca, precio
FROM articulos
WHERE marca IN ('Apple', 'Samsung')
ORDER BY precio DESC;

-- 19. Órdenes completadas o entregadas
SELECT id, usuario_id, total, estado, fecha_creacion
FROM ordenes
WHERE estado IN ('completada', 'entregada')
ORDER BY fecha_creacion DESC;

-- ============================================
-- CONSULTAS CON JOINs
-- ============================================

-- 20. Órdenes con nombre del usuario (INNER JOIN)
SELECT
    o.id AS orden_id,
    u.nombre AS cliente,
    u.email,
    o.total,
    o.estado,
    o.fecha_creacion
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
ORDER BY o.fecha_creacion DESC;

-- 21. Detalle completo de una orden específica
SELECT
    o.id AS orden_id,
    o.fecha_creacion,
    u.nombre AS cliente,
    a.nombre AS articulo,
    oa.cantidad,
    oa.precio_unitario,
    oa.subtotal
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
INNER JOIN orden_articulos oa ON o.id = oa.orden_id
INNER JOIN articulos a ON oa.articulo_id = a.id
WHERE o.id = 1;

-- 22. Total de órdenes por usuario (LEFT JOIN)
SELECT
    u.nombre,
    u.email,
    COUNT(o.id) AS total_ordenes,
    COALESCE(SUM(o.total), 0) AS gasto_total
FROM usuarios u
LEFT JOIN ordenes o ON u.id = o.usuario_id
GROUP BY u.id
ORDER BY gasto_total DESC;

-- 23. Artículos más vendidos
SELECT
    a.nombre,
    a.categoria,
    SUM(oa.cantidad) AS unidades_vendidas,
    ROUND(SUM(oa.subtotal), 2) AS ingresos_totales
FROM articulos a
INNER JOIN orden_articulos oa ON a.id = oa.articulo_id
GROUP BY a.id
ORDER BY unidades_vendidas DESC
LIMIT 10;

-- 24. Usuarios que nunca han comprado (LEFT JOIN con NULL)
SELECT u.nombre, u.email, u.fecha_registro
FROM usuarios u
LEFT JOIN ordenes o ON u.id = o.usuario_id
WHERE o.id IS NULL;

-- 25. Órdenes con más de 2 artículos diferentes
SELECT
    o.id,
    u.nombre AS cliente,
    COUNT(oa.articulo_id) AS total_items,
    o.total
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
INNER JOIN orden_articulos oa ON o.id = oa.orden_id
GROUP BY o.id
HAVING total_items > 2
ORDER BY total_items DESC;

-- ============================================
-- SUBCONSULTAS
-- ============================================

-- 26. Artículos con precio mayor al promedio
SELECT nombre, precio
FROM articulos
WHERE precio > (SELECT AVG(precio) FROM articulos)
ORDER BY precio;

-- 27. Usuario con más órdenes
SELECT nombre, email,
    (SELECT COUNT(*) FROM ordenes WHERE usuario_id = u.id) AS total_ordenes
FROM usuarios u
ORDER BY total_ordenes DESC
LIMIT 1;

-- 28. Categoría con más artículos
SELECT categoria, COUNT(*) AS total
FROM articulos
GROUP BY categoria
HAVING total = (
    SELECT MAX(total) FROM (
        SELECT COUNT(*) AS total
        FROM articulos
        GROUP BY categoria
    )
);

-- ============================================
-- CONSULTAS CON CASE (Condicionales)
-- ============================================

-- 29. Clasificar artículos por rango de precio
SELECT
    nombre,
    precio,
    CASE
        WHEN precio < 50 THEN 'Económico'
        WHEN precio BETWEEN 50 AND 200 THEN 'Medio'
        WHEN precio BETWEEN 200 AND 500 THEN 'Premium'
        ELSE 'Lujo'
    END AS rango_precio
FROM articulos
ORDER BY precio;

-- 30. Estado de stock
SELECT
    nombre,
    stock,
    CASE
        WHEN stock = 0 THEN 'Sin stock'
        WHEN stock < 10 THEN 'Stock bajo'
        WHEN stock < 30 THEN 'Stock normal'
        ELSE 'Stock alto'
    END AS estado_stock
FROM articulos
ORDER BY stock ASC;

-- ============================================
-- CONSULTAS DE ANÁLISIS DE NEGOCIO
-- ============================================

-- 31. Ingresos totales del negocio
SELECT ROUND(SUM(total), 2) AS ingresos_totales
FROM ordenes
WHERE estado IN ('completada', 'entregada');

-- 32. Ticket promedio por orden
SELECT ROUND(AVG(total), 2) AS ticket_promedio
FROM ordenes
WHERE estado IN ('completada', 'entregada');

-- 33. Top 5 clientes por gasto total
SELECT
    u.nombre,
    u.email,
    COUNT(o.id) AS total_ordenes,
    ROUND(SUM(o.total), 2) AS gasto_total
FROM usuarios u
INNER JOIN ordenes o ON u.id = o.usuario_id
WHERE o.estado IN ('completada', 'entregada')
GROUP BY u.id
ORDER BY gasto_total DESC
LIMIT 5;

-- 34. Ventas por categoría
SELECT
    a.categoria,
    COUNT(DISTINCT oa.orden_id) AS ordenes,
    SUM(oa.cantidad) AS unidades_vendidas,
    ROUND(SUM(oa.subtotal), 2) AS ingresos
FROM articulos a
INNER JOIN orden_articulos oa ON a.id = oa.articulo_id
INNER JOIN ordenes o ON oa.orden_id = o.id
WHERE o.estado IN ('completada', 'entregada')
GROUP BY a.categoria
ORDER BY ingresos DESC;

-- 35. Tasa de conversión por ciudad
SELECT
    u.ciudad,
    COUNT(DISTINCT u.id) AS total_usuarios,
    COUNT(DISTINCT o.id) AS total_ordenes,
    ROUND(COUNT(DISTINCT o.id) * 100.0 / COUNT(DISTINCT u.id), 2) AS tasa_conversion
FROM usuarios u
LEFT JOIN ordenes o ON u.id = o.usuario_id AND o.estado IN ('completada', 'entregada')
GROUP BY u.ciudad
ORDER BY tasa_conversion DESC;

-- ============================================
-- CONSULTAS CON FECHAS
-- ============================================

-- 36. Órdenes del último mes
SELECT id, usuario_id, total, fecha_creacion
FROM ordenes
WHERE fecha_creacion >= DATE('now', '-1 month')
ORDER BY fecha_creacion DESC;

-- 37. Usuarios registrados en los últimos 30 días
SELECT nombre, email, fecha_registro
FROM usuarios
WHERE fecha_registro >= DATE('now', '-30 days')
ORDER BY fecha_registro DESC;

-- 38. Órdenes por mes
SELECT
    strftime('%Y-%m', fecha_creacion) AS mes,
    COUNT(*) AS total_ordenes,
    ROUND(SUM(total), 2) AS ingresos
FROM ordenes
WHERE estado IN ('completada', 'entregada')
GROUP BY mes
ORDER BY mes DESC;

-- ============================================
-- VISTAS PREDEFINIDAS
-- ============================================

-- 39. Usar vista de órdenes completas
SELECT * FROM vista_ordenes_completas
ORDER BY fecha_creacion DESC
LIMIT 10;

-- 40. Usar vista de detalle de órdenes
SELECT * FROM vista_detalle_ordenes
WHERE orden_id = 5;

-- 41. Usar vista de stock bajo
SELECT * FROM vista_stock_bajo;

-- ============================================
-- CONSULTAS AVANZADAS
-- ============================================

-- 42. Productos que se compran juntos (Market Basket Analysis básico)
SELECT
    a1.nombre AS producto_1,
    a2.nombre AS producto_2,
    COUNT(*) AS veces_comprados_juntos
FROM orden_articulos oa1
INNER JOIN orden_articulos oa2 ON oa1.orden_id = oa2.orden_id AND oa1.articulo_id < oa2.articulo_id
INNER JOIN articulos a1 ON oa1.articulo_id = a1.id
INNER JOIN articulos a2 ON oa2.articulo_id = a2.id
GROUP BY a1.id, a2.id
ORDER BY veces_comprados_juntos DESC
LIMIT 10;

-- 43. Usuarios que compraron en múltiples categorías
SELECT
    u.nombre,
    COUNT(DISTINCT a.categoria) AS categorias_diferentes
FROM usuarios u
INNER JOIN ordenes o ON u.id = o.usuario_id
INNER JOIN orden_articulos oa ON o.id = oa.orden_id
INNER JOIN articulos a ON oa.articulo_id = a.id
WHERE o.estado IN ('completada', 'entregada')
GROUP BY u.id
HAVING categorias_diferentes > 1
ORDER BY categorias_diferentes DESC;

-- 44. Ratio de cancelación por usuario
SELECT
    u.nombre,
    COUNT(*) AS total_ordenes,
    SUM(CASE WHEN o.estado = 'cancelada' THEN 1 ELSE 0 END) AS canceladas,
    ROUND(SUM(CASE WHEN o.estado = 'cancelada' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS tasa_cancelacion
FROM usuarios u
INNER JOIN ordenes o ON u.id = o.usuario_id
GROUP BY u.id
HAVING total_ordenes > 0
ORDER BY tasa_cancelacion DESC;

-- 45. Análisis RFM simplificado (Recency, Frequency, Monetary)
SELECT
    u.nombre,
    MAX(o.fecha_creacion) AS ultima_compra,  -- Recency
    COUNT(o.id) AS frecuencia,                -- Frequency
    ROUND(SUM(o.total), 2) AS valor_total     -- Monetary
FROM usuarios u
INNER JOIN ordenes o ON u.id = o.usuario_id
WHERE o.estado IN ('completada', 'entregada')
GROUP BY u.id
ORDER BY valor_total DESC;

-- ============================================
-- NOTAS:
-- Estas consultas cubren los casos más comunes:
-- - SELECT básico y filtrado
-- - JOINs (INNER, LEFT)
-- - Agregaciones (COUNT, SUM, AVG, MAX, MIN)
-- - GROUP BY y HAVING
-- - Subconsultas
-- - CASE (condicionales)
-- - Análisis de negocio
-- - Uso de vistas
-- ============================================
