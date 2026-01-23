# Programación Orientada a Objetos (POO) en Python

La Programación Orientada a Objetos (POO) es un paradigma de programación que organiza el código en torno a **objetos** y **clases**. Es muy utilizada porque permite crear programas más organizados, reutilizables y fáciles de mantener.

## Clases y Objetos: Los Pilares de la POO

- **Clase**: Es como un plano o molde que define cómo serán los objetos. Por ejemplo, una clase `Perro` puede definir que todos los perros tienen nombre y pueden ladrar.
- **Objeto**: Es una instancia concreta de una clase. Si la clase es el plano, el objeto es la casa construida con ese plano. Por ejemplo, `mi_perro = Perro("Fido")` crea un objeto de la clase `Perro`.

```python
class Perro:
	def __init__(self, nombre):
		self.nombre = nombre
	def ladrar(self):
		print(f"{self.nombre} dice: ¡Guau!")

mi_perro = Perro("Fido")
mi_perro.ladrar()  # Fido dice: ¡Guau!
```

## Abstracción

La **abstracción** consiste en identificar las características y comportamientos esenciales de un objeto, ignorando los detalles innecesarios. Permite centrarse en lo importante y simplificar el código.

## Herencia

La **herencia** permite crear nuevas clases basadas en otras ya existentes. Así, una clase hija hereda atributos y métodos de la clase padre, y puede agregar o modificar funcionalidades.

```python
class Animal:
	def comer(self):
		print("El animal come")

class Perro(Animal):
	def ladrar(self):
		print("¡Guau!")

mi_perro = Perro()
mi_perro.comer()  # El animal come
mi_perro.ladrar() # ¡Guau!
```

## Encapsulación

La **encapsulación** consiste en ocultar los detalles internos de un objeto y exponer solo lo necesario. En Python, se logra usando atributos privados (por convención, con guión bajo) y métodos públicos.

```python
class CuentaBancaria:
	def __init__(self, saldo):
		self._saldo = saldo  # Atributo "protegido"
	def depositar(self, cantidad):
		self._saldo += cantidad
	def obtener_saldo(self):
		return self._saldo
```

## Polimorfismo

El **polimorfismo** permite que diferentes clases tengan métodos con el mismo nombre, pero comportamientos distintos. Así, se puede usar el mismo método en objetos diferentes.

```python
class Gato:
	def hablar(self):
		print("Miau")

class Perro:
	def hablar(self):
		print("Guau")

animales = [Gato(), Perro()]
for animal in animales:
	animal.hablar()  # Miau, Guau
```

### Ejemplo de polimorfismo con herencia

```python
class Animal:
	def __init__(self, nombre):
		self.nombre = nombre
	def hablar(self):
		print(f"{self.nombre} hace un sonido")

class Gato(Animal):
	def hablar(self):
		print(f"{self.nombre} dice: Miau")

class Perro(Animal):
	def hablar(self):
		print(f"{self.nombre} dice: Guau")

animales = [Gato("Michi"), Perro("Fido")]
for animal in animales:
	animal.hablar()
# Salida:
# Michi dice: Miau
# Fido dice: Guau
```

### Ejemplo de herencia con atributos

```python
class Vehiculo:
	def __init__(self, marca, modelo):
		self.marca = marca
		self.modelo = modelo

class Coche(Vehiculo):
	def __init__(self, marca, modelo, puertas):
		super().__init__(marca, modelo)
		self.puertas = puertas

mi_coche = Coche("Toyota", "Corolla", 4)
print(mi_coche.marca)   # Toyota
print(mi_coche.modelo)  # Corolla
print(mi_coche.puertas) # 4
```

## Ventajas de la Programación Orientada a Objetos

- **Reutilización de código**: Puedes crear nuevas clases a partir de otras existentes.
- **Organización**: El código es más fácil de entender y mantener.
- **Modularidad**: Puedes dividir el programa en partes independientes.
- **Facilidad para trabajar en equipo**: Cada persona puede trabajar en una clase diferente.
- **Escalabilidad**: Es más sencillo agregar nuevas funcionalidades.
