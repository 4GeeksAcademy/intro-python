usuarios = [
    {"id": 1, "nombre": "Ana"},
    {"id": 2, "nombre": "Luis"},
    {"id": 3, "nombre": "Carlos"},
]

# recurre el array irteando y devuelve la primera ocurrencia
usuario = next((u for u in usuarios if u["id"] == 1), None)
print(usuario)

# recurre el array irteando y devuelve una lista con ocurrencias
resultado = list(filter(lambda u: u["id"] == 2, usuarios))
usuario = resultado[0] if resultado else None
print(usuario)

#con un for metodo clasico
usuario = None

for u in usuarios:
    if u["id"] == 2:
        usuario = u
        break

print(usuario)

# MAP 
# ** en diccionarios → desempaqueta claves y valores
# 👉 (equivalente mental a ...obj en JS)
usuarios_con_apellido = list(
    map(lambda u: {**u, "apellido": "Pérez"}, usuarios)
)
print(usuarios_con_apellido)