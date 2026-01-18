# ¿Qué es Python y de dónde viene?


Python es un lenguaje de programación de alto nivel, interpretado y de propósito general, creado por Guido van Rossum y lanzado por primera vez en 1991. Su diseño enfatiza la legibilidad del código y la simplicidad, lo que lo hace ideal tanto para principiantes como para desarrolladores experimentados. Python es ampliamente utilizado en desarrollo web, ciencia de datos, inteligencia artificial, automatización, y muchas otras áreas.

Aunque Python es interpretado, internamente muchas de sus operaciones se ejecutan mediante código compilado en C, lo que le permite ser más rápido que JavaScript en muchos casos. Sin embargo, Node.js (JavaScript en el backend) es muy eficiente en operaciones de entrada/salida y puede superar a Python en ciertos escenarios. Lo importante no es solo el lenguaje, sino cómo se implementa la solución.

Por ejemplo, en Python una operación como sumar todos los elementos de una lista puede ser muy rápida usando funciones nativas:

```python
suma = sum(lista)
```

Pero si se implementa de forma poco eficiente, como usando un bucle manual y operaciones innecesarias, puede ser más lento que una solución equivalente en JavaScript:

```python
suma = 0
for x in lista:
  suma += x  # Si además se añaden operaciones innecesarias aquí, será aún más lento
```

En resumen: la eficiencia depende más de cómo se programa que del lenguaje en sí.

## Tipos de Datos en Python

Python tiene varios tipos de datos básicos que son similares a los de JavaScript, pero con algunas diferencias importantes:

- **int**: Números enteros (por ejemplo, 5, -3, 42)
- **float**: Números decimales (por ejemplo, 3.14, -0.001)
- **str**: Cadenas de texto (por ejemplo, "hola", 'mundo')
- **bool**: Valores booleanos (`True`, `False`)
- **list**: Listas (equivalente a los arrays de JavaScript, por ejemplo, [1, 2, 3])
- **tuple**: Tuplas, similares a listas pero inmutables (por ejemplo, (1, 2, 3))
- **dict**: Diccionarios, equivalentes a los objetos de JavaScript (por ejemplo, {"nombre": "Ana", "edad": 20})
- **set**: Conjuntos, colecciones de elementos únicos (por ejemplo, {1, 2, 3})
- **none**: el tipo de dato undefined no está disponible en Python. Aquí undefined y null

Ejemplo de declaración de variables con diferentes tipos:

```python
entero = 10
decimal = 3.14
texto = "Hola"
booleano = True
lista = [1, 2, 3]
tupla = (4, 5, 6)
diccionario = {"a": 1, "b": 2}
conjunto = {7, 8, 9}
```

# Guía de Transición: De JavaScript a Python para Backend

Esta guía está diseñada para estudiantes que ya conocen JavaScript y están comenzando a aprender backend con Python. Aquí comparamos la sintaxis y conceptos clave para facilitar la transición.

## 1. Sintaxis de JavaScript vs Python

- **Declaración de variables:**
  - JavaScript: `let x = 5;`
  - Python: `x = 5`
- **Bloques de código:**
  - JavaScript usa llaves `{}`
  - Python usa indentación
- **Fin de línea:**
  - JavaScript: `;` (opcional)
  - Python: No se usa `;`

## 2. Paquetes e Importaciones

- **JavaScript:** `import { modulo } from './archivo.js'`
- **Python:** `from archivo import modulo`
- Para crear un paquete en Python, se usa un archivo `__init__.py` en la carpeta del paquete.

## 3. Gestores de Paquetes

- **JavaScript:** npm, yarn
- **Python:** pip, poetry
- Instalar paquete: `pip install nombre_paquete`

## 4. Analizando Tipos de Datos

- **JavaScript:** `typeof variable`
- **Python:** `type(variable)`

## 5. Imprimir Valores

- **JavaScript:** `console.log(valor)`
- **Python:** `print(valor)`

## 6. Función Lambda vs Función Flecha

- **JavaScript (Arrow):** `const suma = (a, b) => a + b;`
- **Python (Lambda):** `suma = lambda a, b: a + b`

## 6.1. Funciones con def en Python

- Para definir funciones en Python se utiliza la palabra clave `def`:
  ```python
  def suma(a, b):
      return a + b
  ```

- **Diferencias entre funciones lambda y funciones definidas con def:**
  - `def` permite crear funciones con múltiples líneas, documentación y lógica compleja.
  - Las funciones lambda son anónimas, de una sola línea y se usan para operaciones simples.
  - Ejemplo de lambda:
    ```python
    suma = lambda a, b: a + b
    ```
  - Ejemplo con def:
    ```python
    def suma(a, b):
        return a + b
    ```
  - Usar `def` es preferible para funciones reutilizables y con lógica extensa.

## 7. Bucles en Listas (Arrays)

- **JavaScript:**
  ```js
  for (let item of array) {
    // ...
  }
  ```
- **Python:**
  ```python
  for item in lista:
      # ...
  ```

## 8. Adición y Eliminación de Elementos

- **Agregar:**
  - JavaScript: `array.push(valor)`
  - Python: `lista.append(valor)`
- **Eliminar:**
  - JavaScript: `array.pop()`
  - Python: `lista.pop()`

## 9. Funciones para Clasificar Listas

- **JavaScript:** `array.sort()`
- **Python:** `lista.sort()` o `sorted(lista)`

## 10. La Declaración switch

- **JavaScript:**
  ```js
  switch(valor) {
    case 1:
      // ...
      break;
  }
  ```
- **Python:** No existe `switch`, se usa `if/elif/else` o desde Python 3.10, `match`:
  ```python
  match valor:
      case 1:
          # ...
  ```

## 11. Listas vs Tuplas

- **Listas:** Mutables (`[1, 2, 3]`)
- **Tuplas:** Inmutables (`(1, 2, 3)`)

## 12. Objetos

- **JavaScript:**
  ```js
  const persona = { nombre: 'Ana', edad: 20 };
  ```
- **Python:**
  ```python
  persona = { 'nombre': 'Ana', 'edad': 20 }
  # O usando clases
  class Persona:
      def __init__(self, nombre, edad):
          self.nombre = nombre
          self.edad = edad
  ```

## 13. PEPs - Python Enhancement Proposals

- Documentos que proponen mejoras al lenguaje Python.
- Ejemplo: PEP 8 (guía de estilo), PEP 20 (Zen de Python).

## 14. PEP 8 - Style Guide for Python Code

- Define las buenas prácticas de estilo en Python.
- Ejemplos:
  - Nombres de variables en minúsculas y con guiones bajos: `mi_variable`
  - constantes en mayusculas
  - operadores siempre colocar un espacio en blanco, antes y después de un operador
  - Los comentarios en la misma línea del código deben separarse con dos espacios en blanco y luego del símbolo # debe ir un solo espacio en blanco.
  - Indentación de 4 espacios
  - Líneas de máximo 79 caracteres
  

---

**¡Bienvenido al mundo del backend con Python!**