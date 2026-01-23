# Condicionales en Python

Las condicionales permiten que un programa tome decisiones y ejecute diferentes bloques de código según ciertas condiciones. En Python, las principales estructuras condicionales son `if`, `elif` y `else`.


## Estructura básica

```python
if condicion:
	# Código si la condición es verdadera
elif otra_condicion:
	# Código si la otra condición es verdadera
else:
	# Código si ninguna condición anterior es verdadera
```

### Ejemplo sencillo

```python
edad = 18
if edad >= 18:
	print("Eres mayor de edad.")
elif edad > 12:
	print("Eres adolescente.")
else:
	print("Eres niño.")
```


## Operadores de comparación en Python

Los operadores de comparación permiten comparar valores y son fundamentales en las condiciones. Los operadores lógicos permiten combinar varias condiciones.

## Tabla de operadores en Python

| Operador | Tipo         | Descripción                        | Ejemplo                  |
|----------|--------------|------------------------------------|--------------------------|
| ==       | Comparación  | Igual a                            | a == b                   |
| !=       | Comparación  | Distinto de                        | a != b                   |
| <        | Comparación  | Menor que                          | a < b                    |
| >        | Comparación  | Mayor que                          | a > b                    |
| <=       | Comparación  | Menor o igual que                  | a <= b                   |
| >=       | Comparación  | Mayor o igual que                  | a >= b                   |
| is       | Identidad    | Es el mismo objeto                  | a is None                |
| is not   | Identidad    | No es el mismo objeto               | a is not None            |
| in       | Pertenencia  | Pertenece a una colección           | x in lista               |
| not in   | Pertenencia  | No pertenece a una colección        | x not in lista           |

### Ejemplos de uso

```python
a = 5
b = 10
print(a == b)   # False
print(a != b)   # True
print(a < b)    # True
print(a > b)    # False
print(a <= 5)   # True
print(b >= 10)  # True

# Operadores de identidad
x = None
print(x is None)      # True
print(x is not None)  # False

# Operadores de pertenencia
lista = [1, 2, 3]
print(2 in lista)     # True
print(5 not in lista) # True

edad = 20
es_estudiante = True
if edad >= 18 and es_estudiante:
	print("Eres mayor de edad y estudiante.")
if edad < 18 or not es_estudiante:
	print("Eres menor de edad o no eres estudiante.")
if not es_estudiante:
	print("No eres estudiante.")
```


## Operadores lógicos en Python

Los operadores lógicos permiten combinar varias condiciones:

- `and`: Verdadero si ambas condiciones son verdaderas.
- `or`: Verdadero si al menos una condición es verdadera.
- `not`: Invierte el valor lógico de la condición.

### Ejemplos de operadores lógicos

```python
# Operador AND
edad = 20
es_estudiante = True
if edad >= 18 and es_estudiante:
	print("Eres mayor de edad y estudiante.")

# Operador OR
if edad < 18 or not es_estudiante:
	print("Eres menor de edad o no eres estudiante.")

# Operador NOT
if not es_estudiante:
	print("No eres estudiante.")
```

## Resumen visual


## Consejos
- Usa sangría (indentación) para definir los bloques de código.
- Puedes anidar condicionales dentro de otras condicionales.
- Los operadores lógicos ayudan a crear condiciones más complejas.

¡Practica creando tus propias condiciones para entender mejor cómo funcionan!
