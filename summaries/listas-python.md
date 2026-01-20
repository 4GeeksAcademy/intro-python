# Listas en Python para programadores que vienen de JavaScript

Las listas en Python son similares a los arrays en JavaScript, pero tienen su propia sintaxis y métodos.

## ¿Cómo declarar una lista?

En JavaScript usarías:
```js
let arr = [1, 2, 3];
```
En Python:
```python
mi_lista = [1, 2, 3]
```

## Acceder a los items en la lista

En ambos lenguajes se usan índices (empezando en 0):
```python
print(mi_lista[0])  # 1
print(mi_lista[2])  # 3
```

## Actualizar elementos en la lista

```python
mi_lista[1] = 99
print(mi_lista)  # [1, 99, 3]
```

## Propiedad len

En JavaScript usarías `arr.length`, en Python es:
```python
print(len(mi_lista))  # 3
```

## Añadiendo elementos a una lista

Usa `append` para añadir al final, o `insert` para una posición específica:
```python
mi_lista.append(4)        # [1, 99, 3, 4]
mi_lista.insert(1, 50)    # [1, 50, 99, 3, 4]
```

## Eliminando items de una lista

`pop` elimina por índice y devuelve el valor:
```python
mi_lista.pop()      # Elimina el último
mi_lista.pop(1)     # Elimina el elemento en la posición 1
```
`remove` elimina por valor:
```python
mi_lista.remove(99) # Elimina el primer 99 que encuentre
```
`del` elimina por índice (no devuelve el valor):
```python
del mi_lista[0]
```

## Iterando sobre una lista (bucles)

```python
for item in mi_lista:
	print(item)
```

## Iterando usando la posición con range

```python
for i in range(len(mi_lista)):
	print(f"Índice {i}: {mi_lista[i]}")
```

---
Las listas en Python son muy flexibles y tienen muchos métodos útiles. ¡Experimenta y compara con lo que ya sabes de JavaScript!
 
## Método extend

El método `extend` añade múltiples elementos de otra lista al final de la lista actual. Es diferente a `append`, que añade el objeto completo como un único elemento.

En JavaScript usarías el spread operator o `concat`:
```js
let arr = [1, 2, 3];
arr = arr.concat([4, 5, 6]);  // [1, 2, 3, 4, 5, 6]
```

En Python con `extend`:
```python
mi_lista = [1, 2, 3]
mi_lista.extend([4, 5, 6])
print(mi_lista)  # [1, 2, 3, 4, 5, 6]
```

**Diferencia entre `append` y `extend`:**
```python
mi_lista = [1, 2, 3]
mi_lista.append([4, 5])      # [1, 2, 3, [4, 5]] - añade la lista completa
mi_lista.extend([4, 5])      # [1, 2, 3, 4, 5] - desempaqueta y añade los elementos
```