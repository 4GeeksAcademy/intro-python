#!/usr/bin/env python3
"""
Script simple para ejecutar consultas SQL desde la línea de comandos
Alternativa ligera a DB Browser for SQLite
"""

import sqlite3
import sys
from pathlib import Path

# Base de datos
DB_FILE = Path(__file__).parent / "ecommerce.db"

def ejecutar_consulta(query):
    """Ejecuta una consulta SQL y muestra los resultados"""

    if not DB_FILE.exists():
        print(f"[ERROR] No se encontró la base de datos: {DB_FILE}")
        print("\nEjecuta primero: python crear_base_datos.py")
        return

    try:
        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()

        # Ejecutar query
        cursor.execute(query)

        # Si es SELECT, mostrar resultados
        if query.strip().upper().startswith('SELECT'):
            resultados = cursor.fetchall()
            columnas = [desc[0] for desc in cursor.description]

            # Mostrar header
            print("\n" + "=" * 80)
            print(" | ".join(f"{col:20}" for col in columnas))
            print("=" * 80)

            # Mostrar filas
            if resultados:
                for fila in resultados:
                    print(" | ".join(f"{str(val)[:20]:20}" for val in fila))
                print("=" * 80)
                print(f"\nTotal: {len(resultados)} fila(s)")
            else:
                print("(Sin resultados)")
                print("=" * 80)

        # Si es INSERT, UPDATE, DELETE, mostrar filas afectadas
        else:
            conn.commit()
            print(f"\n[OK] {cursor.rowcount} fila(s) afectada(s)")

        conn.close()

    except sqlite3.Error as e:
        print(f"\n[ERROR] Error SQL: {e}")
    except Exception as e:
        print(f"\n[ERROR] Error: {e}")

def mostrar_menu():
    """Muestra el menú de consultas predefinidas"""

    consultas = {
        "1": ("Listar todos los usuarios", "SELECT * FROM usuarios;"),
        "2": ("Top 5 artículos más caros", "SELECT nombre, precio, categoria FROM articulos ORDER BY precio DESC LIMIT 5;"),
        "3": ("Órdenes con cliente", "SELECT u.nombre, o.total, o.estado FROM ordenes o JOIN usuarios u ON o.usuario_id = u.id;"),
        "4": ("Artículos más vendidos", "SELECT a.nombre, SUM(oa.cantidad) AS vendidos FROM articulos a JOIN orden_articulos oa ON a.id = oa.articulo_id GROUP BY a.id ORDER BY vendidos DESC;"),
        "5": ("Usuarios por ciudad", "SELECT ciudad, COUNT(*) AS total FROM usuarios GROUP BY ciudad;"),
        "6": ("Stock bajo (< 10)", "SELECT nombre, stock, categoria FROM articulos WHERE stock < 10 ORDER BY stock;"),
        "7": ("Órdenes pendientes", "SELECT o.id, u.nombre, o.total FROM ordenes o JOIN usuarios u ON o.usuario_id = u.id WHERE o.estado = 'pendiente';"),
        "8": ("Total ventas por categoría", "SELECT a.categoria, SUM(oa.subtotal) AS ingresos FROM articulos a JOIN orden_articulos oa ON a.id = oa.articulo_id JOIN ordenes o ON oa.orden_id = o.id WHERE o.estado IN ('completada','entregada') GROUP BY a.categoria;"),
        "9": ("Detalle orden #1", "SELECT a.nombre, oa.cantidad, oa.precio_unitario FROM orden_articulos oa JOIN articulos a ON oa.articulo_id = a.id WHERE oa.orden_id = 1;"),
        "10": ("Vista órdenes completas", "SELECT * FROM vista_ordenes_completas;"),
    }

    print("\n" + "=" * 80)
    print(" CONSULTAS SQL PREDEFINIDAS".center(80))
    print("=" * 80)
    print()

    for num, (descripcion, _) in consultas.items():
        print(f"  {num:2}. {descripcion}")

    print()
    print("  0. Salir")
    print("  C. Consulta personalizada")
    print()

    return consultas

def modo_interactivo():
    """Modo interactivo con menú de consultas"""

    print("=" * 80)
    print(" CLIENTE SQL - Base de Datos E-Commerce".center(80))
    print("=" * 80)
    print(f"\nBase de datos: {DB_FILE.absolute()}")

    if not DB_FILE.exists():
        print("\n[ERROR] Base de datos no encontrada")
        print("Ejecuta primero: python crear_base_datos.py\n")
        return

    while True:
        consultas = mostrar_menu()

        try:
            opcion = input("Selecciona una opción: ").strip().upper()

            if opcion == "0":
                print("\n¡Hasta luego!\n")
                break

            elif opcion == "C":
                print("\nEscribe tu consulta SQL (termina con ; y Enter):")
                query = input("SQL> ").strip()
                if query:
                    ejecutar_consulta(query)
                input("\nPresiona Enter para continuar...")

            elif opcion in consultas:
                descripcion, query = consultas[opcion]
                print(f"\n[{descripcion}]")
                print(f"SQL: {query}\n")
                ejecutar_consulta(query)
                input("\nPresiona Enter para continuar...")

            else:
                print("\n[ERROR] Opción inválida\n")

        except KeyboardInterrupt:
            print("\n\n¡Hasta luego!\n")
            break
        except Exception as e:
            print(f"\n[ERROR] {e}\n")

def main():
    """Punto de entrada principal"""

    if len(sys.argv) > 1:
        # Modo comando: python consultar.py "SELECT * FROM usuarios"
        query = " ".join(sys.argv[1:])
        ejecutar_consulta(query)
    else:
        # Modo interactivo
        modo_interactivo()

if __name__ == "__main__":
    main()
