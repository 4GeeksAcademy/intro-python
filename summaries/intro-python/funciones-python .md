# Funciones en Python para programadores de JavaScript

Las funciones en Python son similares a las de JavaScript, pero la sintaxis es diferente. Aquí tienes una guía rápida:

## ¿Cómo se declara una función?

En JavaScript:
```js
function suma(a, b) {
  return a + b;
}
```
En Python:
```python
def suma(a, b):
	return a + b
```

## Llamar a una función
```python
resultado = suma(2, 3)
print(resultado)  # 5
```

## Funciones con valores por defecto
```python
def saludar(nombre="Mundo"):
	print(f"Hola, {nombre}!")

saludar()           # Hola, Mundo!
saludar("Ana")      # Hola, Ana!
```

## Funciones que retornan varios valores
```python
def operaciones(a, b):
	return a + b, a * b

suma, producto = operaciones(2, 5)
print(suma, producto)  # 7 10
```

## Funciones lambda (funciones anónimas)

En JavaScript usarías:
```js
const doble = x => x * 2;
```
En Python:
```python
doble = lambda x: x * 2
print(doble(4))  # 8
```

Las funciones lambda son útiles para operaciones simples y rápidas, por ejemplo al usarlas con `map`, `filter` o `sorted`:

```python
numeros = [1, 2, 3, 4]
cuadrados = list(map(lambda x: x**2, numeros))
print(cuadrados)  # [1, 4, 9, 16]

pares = list(filter(lambda x: x % 2 == 0, numeros))
print(pares)  # [2, 4]

palabras = ["python", "js", "java"]
ordenadas = sorted(palabras, key=lambda x: len(x))
print(ordenadas)  # ['js', 'java', 'python']
```

---
Recuerda: en Python no se usan llaves `{}` ni punto y coma `;`, sino la indentación para definir los bloques de código.
