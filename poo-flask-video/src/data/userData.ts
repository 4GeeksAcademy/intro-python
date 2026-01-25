// Datos de usuarios de ejemplo para las demos
export const sampleUsers = [
  { id: 1, name: "Ana", email: "ana@email.com" },
  { id: 2, name: "Luis", email: "luis@email.com" },
  { id: 3, name: "Marta", email: "marta@email.com" },
  { id: 4, name: "Pedro", email: "pedro@email.com" },
  { id: 5, name: "Sofía", email: "sofia@email.com" },
];

// Comandos de terminal para la demo en vivo
export const terminalCommands = [
  {
    method: 'GET' as const,
    url: '/users',
    response: sampleUsers,
    status: 200,
  },
  {
    method: 'POST' as const,
    url: '/users',
    body: { name: "Carlos", email: "carlos@email.com" },
    response: { id: 6, name: "Carlos", email: "carlos@email.com" },
    status: 201,
  },
  {
    method: 'GET' as const,
    url: '/users',
    response: [...sampleUsers, { id: 6, name: "Carlos", email: "carlos@email.com" }],
    status: 200,
  },
  {
    method: 'PUT' as const,
    url: '/users/6',
    body: { name: "Carlos García" },
    response: { id: 6, name: "Carlos García", email: "carlos@email.com" },
    status: 200,
  },
  {
    method: 'DELETE' as const,
    url: '/users/6',
    response: { message: "Usuario eliminado" },
    status: 200,
  },
  {
    method: 'GET' as const,
    url: '/users',
    response: sampleUsers,
    status: 200,
  },
];
