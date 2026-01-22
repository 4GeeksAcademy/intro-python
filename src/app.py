
from flask import Flask, jsonify, request, abort

app = Flask(__name__)

# Simulación de base de datos en memoria
users = [
    {"id": 1, "name": "Ana", "email": "ana@email.com"},
    {"id": 2, "name": "Luis", "email": "luis@email.com"},
    {"id": 3, "name": "Marta", "email": "marta@email.com"},
    {"id": 4, "name": "Pedro", "email": "pedro@email.com"},
    {"id": 5, "name": "Sofía", "email": "sofia@email.com"}
]

@app.route('/')
def home():
    return jsonify(message="Hello, World!")

# Obtener todos los usuarios
@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users)

# Obtener un usuario por id
@app.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = next((u for u in users if u['id'] == user_id), None)
    if user:
        return jsonify(user)
    abort(404, description='Usuario no encontrado')

# Crear un nuevo usuario
@app.route('/users', methods=['POST'])
def create_user():
    data = request.get_json()
    if not data or 'name' not in data or 'email' not in data:
        abort(400, description='Datos inválidos')
    new_id = max(u['id'] for u in users) + 1 if users else 1
    new_user = {
        'id': new_id,
        'name': data['name'],
        'email': data['email']
    }
    users.append(new_user)
    return jsonify(users), 201

# Actualizar un usuario existente
@app.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    data = request.get_json()
    user = next((u for u in users if u['id'] == user_id), None)
    if not user:
        abort(404, description='Usuario no encontrado')
    user['name'] = data.get('name', user['name'])
    user['email'] = data.get('email', user['email'])
    return jsonify(user)

# Eliminar un usuario
@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    user = next((u for u in users if u['id'] == user_id), None)
    if not user:
        abort(404, description='Usuario no encontrado')
    users = [u for u in users if u['id'] != user_id]
    return jsonify({'message': 'Usuario eliminado'})

if __name__ == '__main__':
    app.run(debug=True)