class Usuarios:
    def __init__(self):
        self.miembros = [{"id": 1, "name": "Ana", "email": "ana@email.com"},{"id": 2, "name": "Ana", "email": "ana@email.com"}]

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
        return "Índice fuera de rango."
