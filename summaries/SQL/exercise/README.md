# Tutorial de SQL - Base de Datos E-Commerce

## Archivos del Proyecto

```
summaries/SQL/
├── sql.md                      # Tutorial completo de SQL (teoría + ejemplos)
├── schema.sql                  # Esquema de la base de datos (tablas, índices, vistas)
├── mockdata.sql                # Datos de ejemplo (10 usuarios, 30 artículos, 15 órdenes)
├── queries_ejemplos.sql        # 45 consultas SQL de ejemplo
├── crear_base_datos.py         # Script Python para crear la BD
├── ecommerce.db                # Base de datos SQLite (YA CREADA ✅)
└── README.md                   # Este archivo
```

## Estado del Proyecto

✅ **Base de datos creada exitosamente** con:
- **10 usuarios** (clientes en diferentes ciudades de España)
- **30 artículos** (Electrónica, Ropa, Hogar, Deportes, Libros)
- **15 órdenes** (en diferentes estados: entregada, procesando, pendiente, cancelada)
- **25 items** en órdenes (relación M:M entre órdenes y artículos)
- **3 vistas** predefinidas para consultas frecuentes
- **Índices** para búsquedas rápidas

## Instalación de DB Browser for SQLite

Para visualizar y trabajar con la base de datos, necesitas instalar **DB Browser for SQLite**.

### Opción 1: Descarga Directa (Recomendada)

1. Ve a: **https://sqlitebrowser.org/dl/**
2. Descarga la versión para Windows:
   - **DB Browser for SQLite - Standard installer for 64-bit Windows**
   - Archivo: `DB.Browser.for.SQLite-x.x.x-win64.msi`
3. Ejecuta el instalador
4. Sigue el asistente de instalación (Next → Next → Install)

### Opción 2: Winget (Línea de comandos)

```bash
winget install -e --id DBBrowserForSQLite.DBBrowserForSQLite --accept-source-agreements
```

### Opción 3: Chocolatey

```bash
choco install db-browser-for-sqlite
```

## Cómo Abrir la Base de Datos

### Método 1: Desde DB Browser

1. Abre **DB Browser for SQLite**
2. Click en **"Open Database"** (o File → Open Database)
3. Navega a: `E:\Curso FullStack\intro-python\summaries\SQL\`
4. Selecciona el archivo: **`ecommerce.db`**
5. Click en **"Abrir"**

### Método 2: Desde el Explorador de Windows

1. Navega a la carpeta `summaries\SQL\`
2. Haz doble click en **`ecommerce.db`**
3. Se abrirá automáticamente en DB Browser (si está asociado)

## Uso de DB Browser for SQLite

### Explorar Tablas

1. Pestaña **"Database Structure"**: Ver todas las tablas, índices y vistas
2. Click derecho en una tabla → **"Browse Table"**: Ver todos los registros
3. Click derecho en una tabla → **"Modify Table"**: Ver estructura (columnas, tipos, constraints)

### Ejecutar Consultas SQL

1. Pestaña **"Execute SQL"**
2. Escribe o pega una consulta SQL
3. Click en el botón **▶ (Play)** o presiona **F5**
4. Los resultados aparecen abajo

**Ejemplo rápido:**
```sql
SELECT * FROM usuarios;
```

### Consultas de Ejemplo

Abre el archivo **`queries_ejemplos.sql`** y copia/pega las consultas en la pestaña "Execute SQL".

Algunas consultas interesantes:

```sql
-- Top 5 artículos más caros
SELECT nombre, precio, categoria
FROM articulos
ORDER BY precio DESC
LIMIT 5;

-- Órdenes con información del cliente
SELECT
    u.nombre AS cliente,
    o.total,
    o.estado,
    o.fecha_creacion
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id
ORDER BY o.fecha_creacion DESC;

-- Artículos más vendidos
SELECT
    a.nombre,
    SUM(oa.cantidad) AS unidades_vendidas,
    ROUND(SUM(oa.subtotal), 2) AS ingresos
FROM articulos a
INNER JOIN orden_articulos oa ON a.id = oa.articulo_id
GROUP BY a.id
ORDER BY unidades_vendidas DESC;
```

Ver todas las 45 consultas de ejemplo en: **[queries_ejemplos.sql](queries_ejemplos.sql)**

## Estructura de la Base de Datos

### Diagrama de Relaciones

```
┌─────────────┐
│  usuarios   │
│             │
│ - id (PK)   │
│ - nombre    │
│ - email     │
│ - ciudad    │
└──────┬──────┘
       │
       │ 1:M
       │
┌──────▼──────┐         ┌──────────────────┐         ┌─────────────┐
│   ordenes   │         │ orden_articulos  │         │  articulos  │
│             │ 1:M     │  (tabla M:M)     │     M:1 │             │
│ - id (PK)   ├────────►│ - orden_id (FK)  ├◄────────┤ - id (PK)   │
│ - usuario_id│         │ - articulo_id(FK)│         │ - nombre    │
│ - total     │         │ - cantidad       │         │ - precio    │
│ - estado    │         │ - subtotal       │         │ - categoria │
└─────────────┘         └──────────────────┘         └─────────────┘
```

### Tablas

| Tabla | Descripción | Registros |
|-------|-------------|-----------|
| **usuarios** | Clientes de la tienda | 10 |
| **articulos** | Catálogo de productos | 30 |
| **ordenes** | Pedidos realizados | 15 |
| **orden_articulos** | Items en cada pedido (M:M) | 25 |

### Vistas Predefinidas

| Vista | Descripción |
|-------|-------------|
| **vista_ordenes_completas** | Órdenes con información del usuario |
| **vista_detalle_ordenes** | Detalle completo: órdenes + items + artículos |
| **vista_stock_bajo** | Artículos con stock < 10 unidades |

Ejemplo de uso:
```sql
SELECT * FROM vista_ordenes_completas;
SELECT * FROM vista_stock_bajo;
```

## Recrear la Base de Datos

Si necesitas recrear la base de datos desde cero:

```bash
cd summaries/SQL
python crear_base_datos.py
```

Esto:
1. Elimina la base de datos existente
2. Crea el esquema (tablas, índices, vistas)
3. Inserta los datos de ejemplo
4. Muestra un resumen de verificación

## Recursos de Aprendizaje

### Documentación

- **Tutorial completo:** [sql.md](sql.md)
  - SQL vs NoSQL
  - Conceptos fundamentales (tablas, filas, columnas, relaciones)
  - Sintaxis completa (CREATE, ALTER, DROP, SELECT, INSERT, UPDATE, DELETE)
  - Integridad de datos (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, etc.)
  - Transacciones

- **Consultas de ejemplo:** [queries_ejemplos.sql](queries_ejemplos.sql)
  - 45 consultas prácticas
  - Desde básicas hasta avanzadas
  - Comentadas y organizadas por categoría

### Ejercicios Prácticos

1. **Básico:**
   - Listar todos los usuarios de Madrid
   - Obtener artículos de categoría "Electrónica"
   - Contar cuántas órdenes están en estado "pendiente"

2. **Intermedio:**
   - Calcular el total gastado por cada usuario
   - Listar los 10 artículos más vendidos
   - Encontrar usuarios que nunca han comprado

3. **Avanzado:**
   - Crear una consulta que muestre productos que se compran juntos
   - Calcular el ticket promedio por ciudad
   - Analizar la tasa de cancelación de órdenes

## Próximos Pasos

1. ✅ **Instalar DB Browser** (ver instrucciones arriba)
2. ✅ **Abrir ecommerce.db** en DB Browser
3. ✅ **Explorar las tablas** en "Database Structure" y "Browse Data"
4. ✅ **Ejecutar consultas** de ejemplo desde queries_ejemplos.sql
5. ✅ **Leer el tutorial** completo en sql.md
6. ✅ **Practicar** creando tus propias consultas

## Solución de Problemas

### "Cannot open database file"

**Problema:** DB Browser no puede abrir ecommerce.db

**Solución:**
1. Verifica que el archivo existe: `summaries\SQL\ecommerce.db`
2. Verifica permisos de lectura/escritura en la carpeta
3. Cierra DB Browser y vuelve a abrirlo

### "File is not a database"

**Problema:** El archivo está corrupto

**Solución:**
```bash
cd summaries/SQL
python crear_base_datos.py  # Recrear la base de datos
```

### "No tables found"

**Problema:** La base de datos está vacía

**Solución:**
```bash
cd summaries/SQL
python crear_base_datos.py
```

## Alternativas a DB Browser

Si prefieres otras herramientas:

### 1. DBeaver (Multiplataforma, más potente)
- **Descarga:** https://dbeaver.io/download/
- Soporta múltiples bases de datos (MySQL, PostgreSQL, etc.)
- Interfaz más compleja pero más potente

### 2. SQLiteStudio (Multiplataforma)
- **Descarga:** https://sqlitestudio.pl/
- Alternativa ligera y gratuita

### 3. Extensión de VS Code
- **Extensión:** "SQLite Viewer" o "SQLite"
- Permite ver y editar .db directamente en VS Code

### 4. Línea de comandos (sqlite3)

Si tienes SQLite instalado:
```bash
# Abrir base de datos
sqlite3 ecommerce.db

# Listar tablas
.tables

# Ejecutar query
SELECT * FROM usuarios;

# Salir
.quit
```

## Contacto y Soporte

Si tienes dudas sobre SQL o la base de datos:

1. Revisa el tutorial completo: **[sql.md](sql.md)**
2. Consulta las queries de ejemplo: **[queries_ejemplos.sql](queries_ejemplos.sql)**
3. Experimenta con DB Browser (no puedes romper nada, puedes recrear la BD)

---

**¡Feliz aprendizaje de SQL!** 🎉

La mejor manera de aprender es **practicando**. Abre DB Browser, ejecuta consultas, modifica datos, y experimenta.
