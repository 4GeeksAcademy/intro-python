// Todos los snippets de código para el video
// Extraídos de poo.md, usuarios.py y app.py

export const codeSnippets = {
  // ============================================
  // ACTO 1: Fundamentos POO
  // ============================================

  // Ejemplo básico de clase Perro
  perroClass: `class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

    def ladrar(self):
        print(f"{self.nombre} dice: ¡Guau!")

mi_perro = Perro("Fido")
mi_perro.ladrar()  # Fido dice: ¡Guau!`,

  // Encapsulación - CuentaBancaria
  cuentaBancaria: `class CuentaBancaria:
    def __init__(self, saldo):
        self._saldo = saldo  # Atributo "protegido"

    def depositar(self, cantidad):
        self._saldo += cantidad

    def obtener_saldo(self):
        return self._saldo`,

  // Herencia - Animal y Perro
  herenciaAnimal: `class Animal:
    def comer(self):
        print("El animal come")

class Perro(Animal):
    def ladrar(self):
        print("¡Guau!")

mi_perro = Perro()
mi_perro.comer()  # El animal come
mi_perro.ladrar() # ¡Guau!`,

  // Polimorfismo simple - Gato y Perro
  polimorfismoSimple: `class Gato:
    def hablar(self):
        print("Miau")

class Perro:
    def hablar(self):
        print("Guau")

animales = [Gato(), Perro()]
for animal in animales:
    animal.hablar()  # Miau, Guau`,

  // Polimorfismo con herencia
  polimorfismoHerencia: `class Animal:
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
# Michi dice: Miau
# Fido dice: Guau`,

  // Herencia con super() - Vehiculo y Coche
  vehiculoCoche: `class Vehiculo:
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
print(mi_coche.puertas) # 4`,

  // ============================================
  // ACTO 2: Ejemplo Práctico - Clase Usuarios
  // ============================================

  // Clase Usuarios completa
  usuariosClass: `class Usuarios:
    def __init__(self):
        self.miembros = []

    def get_all_members(self):
        return self.miembros

    def get_one_member(self, indice):
        user = next((u for u in self.miembros if u['id'] == indice), None)
        return user

    def add_member(self, nombre):
        self.miembros.append(nombre)
        return f"Miembro '{nombre}' agregado."

    def edit_member(self, indice, nuevo_nombre):
        if 0 <= indice < len(self.miembros):
            anterior = self.miembros[indice]
            self.miembros[indice] = nuevo_nombre
            return f"Miembro '{anterior}' editado a '{nuevo_nombre}'."
        return "Índice fuera de rango."

    def delete_member(self, indice):
        if 0 <= indice < len(self.miembros):
            eliminado = self.miembros.pop(indice)
            return f"Miembro '{eliminado}' eliminado."
        return "Índice fuera de rango."`,

  // ============================================
  // ACTO 2: Integración con Flask
  // ============================================

  // Setup Flask
  flaskSetup: `from flask import Flask, jsonify, request, abort
from entities import Usuarios

app = Flask(__name__)

# Instancia de la clase Usuario
usuarios = Usuarios()

# Inicializar con datos de ejemplo
usuarios.add_member({"id": 1, "name": "Ana", "email": "ana@email.com"})
usuarios.add_member({"id": 2, "name": "Luis", "email": "luis@email.com"})
usuarios.add_member({"id": 3, "name": "Marta", "email": "marta@email.com"})
usuarios.add_member({"id": 4, "name": "Pedro", "email": "pedro@email.com"})
usuarios.add_member({"id": 5, "name": "Sofía", "email": "sofia@email.com"})`,

  // GET all users
  flaskGetAll: `@app.route('/users', methods=['GET'])
def get_users():
    users = usuarios.get_all_members()
    return jsonify(users)`,

  // GET one user
  flaskGetOne: `@app.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = usuarios.get_one_member(user_id)
    if user:
        return jsonify(user)
    abort(404, description='Usuario no encontrado')`,

  // POST create user
  flaskPost: `@app.route('/users', methods=['POST'])
def create_user():
    data = request.get_json()
    if not data or 'name' not in data or 'email' not in data:
        abort(400, description='Datos inválidos')

    new_id = max((u['id'] for u in usuarios.miembros), default=0) + 1
    new_user = {
        'id': new_id,
        'name': data['name'],
        'email': data['email']
    }
    usuarios.add_member(new_user)
    return jsonify(new_user), 201`,

  // PUT update user
  flaskPut: `@app.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    data = request.get_json()
    indice = next((i for i, u in enumerate(usuarios.miembros)
                   if u['id'] == user_id), None)
    if indice is None:
        abort(404, description='Usuario no encontrado')

    user = usuarios.miembros[indice]
    user['name'] = data.get('name', user['name'])
    user['email'] = data.get('email', user['email'])
    usuarios.edit_member(indice, user)
    return jsonify(user)`,

  // DELETE user
  flaskDelete: `@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    indice = next((i for i, u in enumerate(usuarios.miembros)
                   if u['id'] == user_id), None)
    if indice is None:
        abort(404, description='Usuario no encontrado')

    usuarios.delete_member(indice)
    return jsonify({'message': 'Usuario eliminado'})`,
};
