

from flask import Flask, jsonify, request, abort
from entities import Usuarios


app = Flask(__name__)

###### USUARIOS #######
# Instancia de la clase Usuario para manejar los miembros
usuarios = Usuarios()

# # Inicializar con algunos usuarios de ejemplo
# usuarios.add_member({"id": 1, "name": "Ana", "email": "ana@email.com"})
# usuarios.add_member({"id": 2, "name": "Luis", "email": "luis@email.com"})
# usuarios.add_member({"id": 3, "name": "Marta", "email": "marta@email.com"})
# usuarios.add_member({"id": 4, "name": "Pedro", "email": "pedro@email.com"})
# usuarios.add_member({"id": 5, "name": "Sofía", "email": "sofia@email.com"})





@app.route('/')
def home():
    return jsonify(message="Hello, World!")


# Obtener todos los usuarios
@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(usuarios.miembros)

# Obtener un usuario por id
@app.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = next((u for u in usuarios.miembros if u['id'] == user_id), None)
    if user:
        return jsonify(user)
    abort(404, description='Usuario no encontrado')

# Crear un nuevo usuario
@app.route('/users', methods=['POST'])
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
    return jsonify(usuarios.miembros), 201

# Actualizar un usuario existente
@app.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    data = request.get_json()
    indice = next((i for i, u in enumerate(usuarios.miembros) if u['id'] == user_id), None)
    if indice is None:
        abort(404, description='Usuario no encontrado')
    user = usuarios.miembros[indice]
    user['name'] = data.get('name', user['name'])
    user['email'] = data.get('email', user['email'])
    usuarios.edit_member(indice, user)
    return jsonify(user)

# Eliminar un usuario
@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    indice = next((i for i, u in enumerate(usuarios.miembros) if u['id'] == user_id), None)
    if indice is None:
        abort(404, description='Usuario no encontrado')
    usuarios.delete_member(indice)
    return jsonify({'message': 'Usuario eliminado'})








if __name__ == '__main__':
    app.run(debug=True)