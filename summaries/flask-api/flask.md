## Introducción a Flask para Principiantes

Flask es un micro-framework de Python para crear aplicaciones web y APIs de manera sencilla y rápida. Es ideal para quienes recién empiezan en backend porque es fácil de entender y no requiere mucha configuración.

---

### 1. Flask Hello-World explicado

```python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello_world():
	return '¡Hola, mundo!'

if __name__ == '__main__':
	app.run(debug=True)
```

---

### Endpoint para probar todos los códigos de error

Puedes crear un solo endpoint que reciba el código de error como parámetro y devuelva el error correspondiente:

```python
@app.route('/probar_error/<int:codigo>')
def probar_error(codigo):
	mensajes = {
		400: "Solicitud incorrecta (Bad Request)",
		401: "No autorizado (Unauthorized)",
		403: "Prohibido (Forbidden)",
		404: "No encontrado (Not Found)",
		500: "Error interno del servidor (Internal Server Error)",
		418: "Soy una tetera (I'm a teapot)"
	}
	mensaje = mensajes.get(codigo, f"Error personalizado con código {codigo}")
	abort(codigo, description=mensaje)
```

Así puedes probar cualquier código de error accediendo a `/probar_error/400`, `/probar_error/401`, etc.

- `from flask import Flask`: Importa la clase Flask.
- `app = Flask(__name__)`: Crea la aplicación.
- `@app.route('/')`: Define la ruta principal ("/").
- `def hello_world()`: Función que responde a esa ruta.
- `app.run(debug=True)`: Inicia el servidor en modo debug (útil para desarrollo).

---

Puedes agregar más rutas (endpoints) así:

```python
@app.route('/saludo')
def saludo():
	return '¡Hola desde otro endpoint!'
```

Cada función decorada con `@app.route` es un endpoint diferente.

---

### 3. Respondiendo un cuerpo JSON con su código de respuesta

Para responder con JSON y un código de estado:

```python
from flask import jsonify

@app.route('/api/saludo')
def api_saludo():
	respuesta = {'mensaje': '¡Hola, API!'}
	return jsonify(respuesta), 200  # 200 es el código HTTP de éxito
```

- `jsonify`: Convierte un diccionario de Python a JSON.
- El segundo valor (`200`) es el código de respuesta HTTP.

---

### 4. Manejo de errores y validaciones

Puedes manejar errores y validar datos así:

```python
from flask import request, abort

@app.route('/api/suma', methods=['POST'])
def suma():
	datos = request.get_json()
	if not datos or 'a' not in datos or 'b' not in datos:
		abort(400, description="Faltan parámetros 'a' o 'b'")
	try:
		resultado = datos['a'] + datos['b']
	except TypeError:
		abort(400, description="Los parámetros deben ser números")
	return jsonify({'resultado': resultado})
```

- `request.get_json()`: Obtiene el cuerpo JSON enviado.
- `abort(400, description="...")`: Devuelve un error 400 (Bad Request) con mensaje personalizado.

#### Usando throw (raise) en Python

En Python, para lanzar errores personalizados, se usa `raise`:

```python
@app.route('/api/dividir', methods=['POST'])
def dividir():
	datos = request.get_json()
	try:
		a = datos['a']
		b = datos['b']
		if b == 0:
			raise ValueError("No se puede dividir por cero")
		resultado = a / b
	except (KeyError, TypeError):
		abort(400, description="Parámetros inválidos")
	except ValueError as e:
		abort(400, description=str(e))
	return jsonify({'resultado': resultado})
```

- `raise ValueError("mensaje")`: Lanza un error que puedes capturar y manejar con `abort`.

---
