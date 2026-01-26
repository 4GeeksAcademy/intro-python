#!/usr/bin/env python3
"""
Script para crear y poblar la base de datos SQLite
Usa el módulo sqlite3 integrado en Python
"""

import sqlite3
import os
from pathlib import Path

# Directorio del script
SCRIPT_DIR = Path(__file__).parent

# Archivos SQL
SCHEMA_FILE = SCRIPT_DIR / "schema.sql"
MOCKDATA_FILE = SCRIPT_DIR / "mockdata.sql"
DB_FILE = SCRIPT_DIR / "ecommerce.db"

def ejecutar_script_sql(cursor, archivo_sql):
    """Ejecuta un archivo SQL completo"""
    print(f"\n[INFO] Ejecutando: {archivo_sql.name}")

    with open(archivo_sql, 'r', encoding='utf-8') as f:
        script = f.read()

    try:
        cursor.executescript(script)
        print(f"[OK] {archivo_sql.name} ejecutado correctamente")
        return True
    except sqlite3.Error as e:
        print(f"[ERROR] Error ejecutando {archivo_sql.name}: {e}")
        return False

def main():
    """Crear base de datos y ejecutar scripts"""

    print("=" * 60)
    print("CREACIÓN DE BASE DE DATOS E-COMMERCE")
    print("=" * 60)

    # Eliminar base de datos existente si existe
    if DB_FILE.exists():
        print(f"\n[INFO] Eliminando base de datos existente: {DB_FILE.name}")
        DB_FILE.unlink()

    # Conectar a la base de datos (la crea si no existe)
    print(f"\n[INFO] Creando base de datos: {DB_FILE.name}")
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    # Ejecutar schema
    if not ejecutar_script_sql(cursor, SCHEMA_FILE):
        print("\n[ERROR] Fallo al crear el esquema")
        conn.close()
        return

    # Ejecutar mockdata
    if not ejecutar_script_sql(cursor, MOCKDATA_FILE):
        print("\n[ERROR] Fallo al insertar datos")
        conn.close()
        return

    # Commit de cambios
    conn.commit()

    # Verificar datos
    print("\n" + "=" * 60)
    print("VERIFICACIÓN DE DATOS")
    print("=" * 60)

    cursor.execute("""
        SELECT 'USUARIOS' AS Tabla, COUNT(*) AS Total FROM usuarios
        UNION ALL
        SELECT 'ARTÍCULOS', COUNT(*) FROM articulos
        UNION ALL
        SELECT 'ÓRDENES', COUNT(*) FROM ordenes
        UNION ALL
        SELECT 'ITEMS', COUNT(*) FROM orden_articulos
    """)

    resultados = cursor.fetchall()
    print()
    for tabla, total in resultados:
        print(f"  {tabla:15} {total:>5} registros")

    print("\n" + "=" * 60)
    print("[OK] BASE DE DATOS CREADA EXITOSAMENTE")
    print("=" * 60)
    print(f"\nArchivo: {DB_FILE.absolute()}")
    print(f"Tamaño: {DB_FILE.stat().st_size / 1024:.2f} KB")

    # Mostrar algunas consultas de ejemplo
    print("\n" + "=" * 60)
    print("DATOS DE EJEMPLO")
    print("=" * 60)

    # Top 5 artículos más caros
    print("\nTop 5 Artículos Más Caros:")
    cursor.execute("""
        SELECT nombre, precio, categoria
        FROM articulos
        ORDER BY precio DESC
        LIMIT 5
    """)
    for nombre, precio, categoria in cursor.fetchall():
        print(f"  - {nombre:40} ${precio:>8.2f}  [{categoria}]")

    # Usuarios con más órdenes
    print("\nUsuarios con Más Órdenes:")
    cursor.execute("""
        SELECT u.nombre, COUNT(o.id) AS total_ordenes
        FROM usuarios u
        LEFT JOIN ordenes o ON u.id = o.usuario_id
        GROUP BY u.id
        ORDER BY total_ordenes DESC
        LIMIT 5
    """)
    for nombre, total in cursor.fetchall():
        print(f"  - {nombre:40} {total:>3} órdenes")

    # Cerrar conexión
    conn.close()

    print("\n" + "=" * 60)
    print("PRÓXIMOS PASOS")
    print("=" * 60)
    print("\n1. Instalar DB Browser for SQLite:")
    print("   https://sqlitebrowser.org/dl/")
    print("\n2. Abrir la base de datos:")
    print(f"   - Abrir DB Browser")
    print(f"   - File -> Open Database")
    print(f"   - Seleccionar: {DB_FILE.absolute()}")
    print("\n3. Explorar las tablas y ejecutar consultas SQL")
    print("\n4. Ejecutar consultas de ejemplo:")
    print(f"   Ver archivo: queries_ejemplos.sql")
    print()

if __name__ == "__main__":
    main()
