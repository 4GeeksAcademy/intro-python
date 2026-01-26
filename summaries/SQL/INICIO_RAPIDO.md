# Inicio Rápido - Tutorial SQL

## ¿Qué hay aquí?

✅ **Tutorial completo de SQL** en [sql.md](sql.md)
✅ **Base de datos de ejemplo** ya creada ([ecommerce.db](ecommerce.db))
✅ **45 consultas SQL de ejemplo** en [queries_ejemplos.sql](queries_ejemplos.sql)
✅ **Herramientas para trabajar** con la base de datos

---

## Opción 1: Interfaz Gráfica (Recomendada)

### Instalar DB Browser for SQLite

1. **Descarga:** https://sqlitebrowser.org/dl/
2. **Instala** el archivo `.msi` descargado
3. **Abre** DB Browser for SQLite
4. **Abre la base de datos:**
   - File → Open Database
   - Selecciona: `ecommerce.db`

### Explorar la Base de Datos

- **Pestaña "Database Structure"**: Ver tablas, índices, vistas
- **Pestaña "Browse Data"**: Ver registros de cada tabla
- **Pestaña "Execute SQL"**: Ejecutar consultas SQL

**Detalles:** Ver [INSTALAR_DB_BROWSER.md](INSTALAR_DB_BROWSER.md)

---

## Opción 2: Línea de Comandos (Sin instalación)

### Ejecutar Consulta Directa

```bash
cd summaries/SQL
python consultar.py "SELECT * FROM usuarios"
```

### Modo Interactivo (Menú)

```bash
cd summaries/SQL
python consultar.py
```

Verás un menú con 10 consultas predefinidas:

```
1. Listar todos los usuarios
2. Top 5 artículos más caros
3. Órdenes con cliente
4. Artículos más vendidos
...
C. Consulta personalizada
```

---

## Primeras Consultas

### 1. Ver todos los usuarios

```sql
SELECT * FROM usuarios;
```

**Resultado:** 10 usuarios (Ana, Luis, Marta, Pedro, Sofía...)

### 2. Artículos más caros

```sql
SELECT nombre, precio, categoria
FROM articulos
ORDER BY precio DESC
LIMIT 5;
```

**Resultado:** iPhone 14 Pro ($1199), Samsung S23 ($899), Laptop HP ($799)...

### 3. Órdenes con información del cliente

```sql
SELECT
    u.nombre AS cliente,
    o.total,
    o.estado,
    o.fecha_creacion
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
ORDER BY o.fecha_creacion DESC;
```

**Resultado:** 15 órdenes con nombre del cliente

### 4. Artículos más vendidos

```sql
SELECT
    a.nombre,
    SUM(oa.cantidad) AS unidades_vendidas,
    ROUND(SUM(oa.subtotal), 2) AS ingresos
FROM articulos a
INNER JOIN orden_articulos oa ON a.id = oa.articulo_id
INNER JOIN ordenes o ON oa.orden_id = o.id
WHERE o.estado IN ('completada', 'entregada')
GROUP BY a.id
ORDER BY unidades_vendidas DESC;
```

**Resultado:** Top productos vendidos con ingresos generados

---

## Contenido de la Base de Datos

### Tablas

| Tabla | Registros | Descripción |
|-------|-----------|-------------|
| **usuarios** | 10 | Clientes (nombre, email, ciudad) |
| **articulos** | 30 | Productos (nombre, precio, stock, categoría) |
| **ordenes** | 15 | Pedidos (usuario, total, estado) |
| **orden_articulos** | 25 | Items en pedidos (cantidad, precio) |

### Categorías de Artículos

- **Electrónica:** 10 productos (laptops, smartphones, tablets...)
- **Ropa:** 8 productos (camisetas, jeans, zapatillas...)
- **Hogar:** 6 productos (cafetera, aspiradora, sartén...)
- **Deportes:** 4 productos (bicicleta, mancuernas, esterilla...)
- **Libros:** 2 productos (Clean Code, El Código Da Vinci)

### Vistas Predefinidas

```sql
-- Órdenes con info del usuario
SELECT * FROM vista_ordenes_completas;

-- Detalle completo: órdenes + items + artículos
SELECT * FROM vista_detalle_ordenes WHERE orden_id = 1;

-- Productos con stock bajo
SELECT * FROM vista_stock_bajo;
```

---

## Estructura de Aprendizaje

### 1. Teoría (Leer primero)

📖 **[sql.md](sql.md)** - Tutorial completo (aprox. 30-45 min de lectura)

- ✅ SQL vs NoSQL
- ✅ Conceptos fundamentales (tablas, filas, columnas, relaciones)
- ✅ Sintaxis completa (CREATE, SELECT, INSERT, UPDATE, DELETE, etc.)
- ✅ Integridad de datos (PRIMARY KEY, FOREIGN KEY, etc.)
- ✅ Transacciones

### 2. Práctica (Ejecutar consultas)

🔧 **[queries_ejemplos.sql](queries_ejemplos.sql)** - 45 consultas comentadas

**Orden sugerido:**
1. Consultas básicas (1-10): SELECT, WHERE, ORDER BY
2. Agregaciones (11-19): COUNT, SUM, AVG, GROUP BY
3. JOINs (20-25): INNER JOIN, LEFT JOIN
4. Subconsultas (26-28): Consultas anidadas
5. Análisis de negocio (31-35): Ingresos, ticket promedio, top clientes

### 3. Experimentación (Crear tus propias consultas)

Intenta resolver estos ejercicios:

**Básico:**
- ¿Cuántos usuarios hay en Barcelona?
- ¿Qué artículos de categoría "Deportes" cuestan menos de $50?
- ¿Cuántas órdenes están "canceladas"?

**Intermedio:**
- ¿Cuál es el precio promedio de productos de "Electrónica"?
- ¿Qué usuarios han comprado más de 1 vez?
- ¿Cuál es el total de ingresos por ciudad?

**Avanzado:**
- ¿Qué productos se compran juntos frecuentemente?
- ¿Cuál es la tasa de conversión (órdenes/usuarios) por ciudad?
- ¿Qué categoría tiene el ticket promedio más alto?

---

## Archivos del Proyecto

```
summaries/SQL/
│
├── 📖 INICIO_RAPIDO.md          ← Este archivo
├── 📖 README.md                 ← Documentación completa
├── 📖 INSTALAR_DB_BROWSER.md    ← Guía de instalación
│
├── 📚 sql.md                    ← Tutorial completo de SQL
├── 💾 ecommerce.db              ← Base de datos SQLite (YA CREADA)
│
├── 📜 schema.sql                ← Esquema de la BD (tablas, índices, vistas)
├── 📜 mockdata.sql              ← Datos de ejemplo
├── 📜 queries_ejemplos.sql      ← 45 consultas de ejemplo
│
├── 🐍 crear_base_datos.py       ← Script para crear la BD
└── 🐍 consultar.py              ← Cliente SQL de línea de comandos
```

---

## Flujo de Trabajo Sugerido

### Día 1: Fundamentos (1-2 horas)

1. ✅ Lee **sql.md** sección "SQL vs NoSQL"
2. ✅ Lee **sql.md** sección "Conceptos Fundamentales"
3. ✅ Instala DB Browser (o usa `consultar.py`)
4. ✅ Abre `ecommerce.db`
5. ✅ Explora las tablas en "Browse Data"
6. ✅ Ejecuta las primeras 10 consultas de `queries_ejemplos.sql`

### Día 2: Consultas Intermedias (2-3 horas)

1. ✅ Lee **sql.md** sección "Sintaxis SQL" (SELECT, WHERE, JOINs)
2. ✅ Ejecuta consultas 11-25 de `queries_ejemplos.sql`
3. ✅ Intenta modificar las consultas (cambiar filtros, ordenamiento)
4. ✅ Crea 5 consultas propias basadas en los ejemplos

### Día 3: Temas Avanzados (2-3 horas)

1. ✅ Lee **sql.md** sección "Integridad de Datos"
2. ✅ Lee **sql.md** sección "Transacciones"
3. ✅ Ejecuta consultas 26-45 de `queries_ejemplos.sql`
4. ✅ Intenta crear tus propias vistas
5. ✅ Experimenta con INSERT, UPDATE, DELETE (puedes recrear la BD después)

### Proyecto Final: Análisis de Negocio

Crea un informe SQL que responda:

1. ¿Cuáles son los 5 clientes más valiosos?
2. ¿Qué categoría genera más ingresos?
3. ¿Qué productos necesitan reabastecimiento? (stock bajo)
4. ¿Cuál es el ticket promedio por ciudad?
5. ¿Qué productos se compran juntos frecuentemente?

---

## Comandos Rápidos

### Ver estructura de la BD

```bash
python consultar.py "SELECT name FROM sqlite_master WHERE type='table'"
```

### Contar registros de todas las tablas

```bash
python consultar.py "SELECT 'usuarios' AS tabla, COUNT(*) AS total FROM usuarios UNION ALL SELECT 'articulos', COUNT(*) FROM articulos UNION ALL SELECT 'ordenes', COUNT(*) FROM ordenes"
```

### Top 10 artículos más vendidos

```bash
python consultar.py "SELECT a.nombre, SUM(oa.cantidad) AS vendidos FROM articulos a JOIN orden_articulos oa ON a.id = oa.articulo_id GROUP BY a.id ORDER BY vendidos DESC LIMIT 10"
```

### Recrear la base de datos

```bash
python crear_base_datos.py
```

---

## Recursos Adicionales

### Documentación Oficial

- **SQLite:** https://www.sqlite.org/docs.html
- **MySQL:** https://dev.mysql.com/doc/
- **PostgreSQL:** https://www.postgresql.org/docs/

### Tutoriales Interactivos

- **SQLZoo:** https://sqlzoo.net/ (ejercicios interactivos)
- **SQLBolt:** https://sqlbolt.com/ (tutorial paso a paso)
- **W3Schools SQL:** https://www.w3schools.com/sql/

### Práctica

- **LeetCode SQL:** https://leetcode.com/problemset/database/
- **HackerRank SQL:** https://www.hackerrank.com/domains/sql
- **SQL Murder Mystery:** https://mystery.knightlab.com/ (juego de detectives con SQL)

---

## Próximos Pasos

1. ✅ **Leer:** [sql.md](sql.md) - Teoría completa
2. ✅ **Instalar:** DB Browser (ver [INSTALAR_DB_BROWSER.md](INSTALAR_DB_BROWSER.md))
3. ✅ **Abrir:** `ecommerce.db` en DB Browser
4. ✅ **Ejecutar:** Consultas de [queries_ejemplos.sql](queries_ejemplos.sql)
5. ✅ **Experimentar:** Crear tus propias consultas
6. ✅ **Practicar:** Resolver ejercicios en SQLZoo o LeetCode

---

## Soporte

Si tienes dudas:

1. **Revisa:** [README.md](README.md) - Documentación completa
2. **Lee:** [sql.md](sql.md) - Tutorial con ejemplos
3. **Consulta:** [queries_ejemplos.sql](queries_ejemplos.sql) - 45 ejemplos prácticos
4. **Experimenta:** No puedes "romper" nada (siempre puedes recrear la BD)

---

**¡Feliz aprendizaje de SQL!** 🎉

La mejor manera de aprender es **practicando**. Ejecuta consultas, modifica datos, experimenta. ¡Diviértete!
