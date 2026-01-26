# Instalación de DB Browser for SQLite

## Opción 1: Descarga Manual (MÁS FÁCIL) ⭐

### Paso 1: Descargar

1. Abre tu navegador
2. Ve a: **https://sqlitebrowser.org/dl/**
3. Busca la sección "Windows"
4. Descarga: **"DB Browser for SQLite - Standard installer for 64-bit Windows"**
   - Archivo: `DB.Browser.for.SQLite-3.12.2-win64.msi` (o versión más reciente)
   - Tamaño: ~60 MB

### Paso 2: Instalar

1. Abre el archivo descargado (`.msi`)
2. Click en **"Next"**
3. Acepta la licencia → **"Next"**
4. Deja la ruta por defecto → **"Next"**
5. Click en **"Install"**
6. Espera a que termine la instalación
7. Click en **"Finish"**

### Paso 3: Verificar

1. Busca **"DB Browser for SQLite"** en el menú inicio
2. Ábrelo
3. Deberías ver la interfaz principal

## Opción 2: Winget (Línea de comandos)

Abre PowerShell o CMD y ejecuta:

```bash
winget install -e --id DBBrowserForSQLite.DBBrowserForSQLite --accept-source-agreements
```

Si te pide aceptar términos, responde **Y** (Yes).

## Opción 3: Chocolatey

Si tienes Chocolatey instalado:

```bash
choco install db-browser-for-sqlite
```

## Opción 4: Portable (Sin instalación)

Si prefieres no instalar:

1. Ve a: https://sqlitebrowser.org/dl/
2. Busca "Windows - PortableApp"
3. Descarga el archivo ZIP
4. Extrae a una carpeta (ej: `C:\Tools\DBBrowser\`)
5. Ejecuta `DB Browser for SQLite.exe`

---

## Abrir la Base de Datos

Una vez instalado DB Browser:

### Método 1: Desde DB Browser

1. Abre **DB Browser for SQLite**
2. Click en **"Open Database"** (primer botón)
3. Navega a: `E:\Curso FullStack\intro-python\summaries\SQL\`
4. Selecciona: **`ecommerce.db`**
5. Click **"Abrir"**

### Método 2: Desde el Explorador

1. Navega a `summaries\SQL\` en el Explorador de Windows
2. Haz **doble click** en `ecommerce.db`
3. Se abrirá automáticamente en DB Browser

### Método 3: Arrastrar y Soltar

1. Abre DB Browser
2. Arrastra el archivo `ecommerce.db` desde el explorador
3. Suéltalo en la ventana de DB Browser

---

## Primeros Pasos en DB Browser

### Ver las Tablas

1. Pestaña **"Database Structure"**
2. Expande **"Tables"**
3. Verás:
   - ✅ usuarios (10 registros)
   - ✅ articulos (30 registros)
   - ✅ ordenes (15 registros)
   - ✅ orden_articulos (25 registros)

### Ver los Datos

1. Pestaña **"Browse Data"**
2. Selecciona una tabla en el dropdown
3. Verás todos los registros en formato tabla

### Ejecutar Consultas SQL

1. Pestaña **"Execute SQL"**
2. Escribe una consulta:
   ```sql
   SELECT * FROM usuarios;
   ```
3. Click en **▶ (Play)** o presiona **F5**
4. Los resultados aparecen abajo

---

## Consultas Rápidas para Probar

### 1. Listar todos los usuarios
```sql
SELECT * FROM usuarios;
```

### 2. Artículos más caros
```sql
SELECT nombre, precio, categoria
FROM articulos
ORDER BY precio DESC
LIMIT 5;
```

### 3. Órdenes con cliente
```sql
SELECT
    u.nombre AS cliente,
    o.total,
    o.estado,
    o.fecha_creacion
FROM ordenes o
INNER JOIN usuarios u ON o.usuario_id = u.id;
```

### 4. Artículos más vendidos
```sql
SELECT
    a.nombre,
    SUM(oa.cantidad) AS unidades_vendidas
FROM articulos a
INNER JOIN orden_articulos oa ON a.id = oa.articulo_id
GROUP BY a.id
ORDER BY unidades_vendidas DESC
LIMIT 10;
```

### 5. Usar una vista predefinida
```sql
SELECT * FROM vista_ordenes_completas;
```

---

## Atajos de Teclado Útiles

| Atajo | Acción |
|-------|--------|
| **Ctrl + O** | Abrir base de datos |
| **F5** | Ejecutar consulta SQL |
| **Ctrl + R** | Refrescar estructura |
| **Ctrl + T** | Nueva pestaña SQL |
| **Ctrl + W** | Cerrar pestaña |

---

## Solución de Problemas

### No puedo encontrar DB Browser después de instalarlo

**Solución:**
- Busca "DB Browser" en el menú inicio de Windows
- O busca "SQLite" en el menú inicio
- Ruta por defecto: `C:\Program Files\DB Browser for SQLite\DB Browser for SQLite.exe`

### "Cannot open database file"

**Solución:**
1. Verifica que el archivo `ecommerce.db` existe
2. Ruta completa: `E:\Curso FullStack\intro-python\summaries\SQL\ecommerce.db`
3. Si no existe, recréalo:
   ```bash
   cd summaries/SQL
   python crear_base_datos.py
   ```

### DB Browser se congela al abrir

**Solución:**
1. Cierra DB Browser
2. Elimina el archivo de configuración:
   - Windows: `%APPDATA%\DB Browser for SQLite\`
3. Vuelve a abrir DB Browser

---

## Próximos Pasos

1. ✅ Instalar DB Browser (usa Opción 1 si tienes dudas)
2. ✅ Abrir `ecommerce.db`
3. ✅ Explorar las tablas en "Database Structure"
4. ✅ Ver datos en "Browse Data"
5. ✅ Ejecutar consultas en "Execute SQL"
6. ✅ Abrir `queries_ejemplos.sql` y probar las 45 consultas
7. ✅ Leer el tutorial completo en `sql.md`

---

## Alternativas si DB Browser no funciona

### VS Code + Extensión SQLite

1. Abre VS Code
2. Instala la extensión **"SQLite Viewer"**
3. Abre el archivo `ecommerce.db`
4. Click derecho → "Open with SQLite Viewer"

### DBeaver (Más potente)

1. Descarga: https://dbeaver.io/download/
2. Instala DBeaver
3. New Database Connection → SQLite
4. Selecciona `ecommerce.db`

---

**¡Listo para empezar!** 🚀

Cualquier duda, revisa el archivo **README.md** en esta misma carpeta.
