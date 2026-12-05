# Biblioteca API

API REST para una biblioteca digital que administra **libros** y **préstamos**. Está construida con Node.js, Express y SQLite, y puede consumirse desde cualquier cliente HTTP (Postman, un frontend o una app móvil).

El proyecto está organizado por capas:

- **Rutas:** reciben la petición.
- **Controladores:** validan los datos y aplican las reglas de negocio.
- **Modelos:** consultan la base de datos.

Todos los errores se devuelven en formato JSON.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js 18 o superior | Entorno de ejecución |
| Express | Servidor HTTP y rutas |
| SQLite (better-sqlite3) | Base de datos |
| dotenv | Variables de entorno |
| nodemon | Reinicio automático en desarrollo |
| Postman / REST Client | Pruebas de los endpoints |

## Estructura del proyecto

```
practica.biblioteca.api/
├── src/
│   ├── app.js                 # Configuración de Express, middlewares y rutas
│   ├── server.js              # Punto de entrada: levanta el servidor
│   ├── config/db.js           # Conexión a SQLite y creación de tablas
│   ├── routes/                # libros.routes.js, prestamos.routes.js
│   ├── controllers/           # Validaciones y reglas de negocio
│   ├── models/                # Consultas a la base de datos
│   ├── middlewares/           # logger.js y errorHandler.js
│   └── utils/httpError.js     # Error con código de estado HTTP
├── postman/                   # Colección de Postman
├── requests.http              # Pruebas para REST Client (VS Code)
├── .env.example
└── package.json
```

## Instalación y ejecución

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/djverduzco/practica.biblioteca.api.git
   cd practica.biblioteca.api
   npm install
   ```

2. Crea el archivo `.env` a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

   | Variable | Descripción | Valor por defecto |
   |---|---|---|
   | `PORT` | Puerto del servidor | `3000` |
   | `DB_FILE` | Archivo de la base de datos SQLite | `biblioteca.db` |

3. Inicia el servidor:

   ```bash
   npm run dev     # desarrollo (nodemon)
   npm start       # producción
   ```

   El servidor queda disponible en `http://localhost:3000`. Las tablas se crean automáticamente la primera vez que arranca.

## Modelo de datos

**libros:** `id`, `titulo` (obligatorio), `autor` (obligatorio), `anio`, `isbn` (único), `disponible` (1 = sí, 0 = no; por defecto 1).

**prestamos:** `id`, `libro_id` (llave foránea a `libros`), `nombre_usuario` (obligatorio), `fecha_prestamo` (automática), `fecha_devolucion` (nula hasta que se devuelve).

## Endpoints

URL base: `http://localhost:3000/api`

| Método | Ruta | Descripción | Éxito | Errores posibles |
|---|---|---|---|---|
| GET | `/libros` | Lista los libros (filtro opcional `?autor=`) | 200 | — |
| GET | `/libros/:id` | Obtiene un libro | 200 | 404 |
| POST | `/libros` | Crea un libro | 201 | 400, 409 |
| PUT | `/libros/:id` | Actualiza un libro | 200 | 400, 404, 409 |
| DELETE | `/libros/:id` | Elimina un libro | 204 | 404, 409 |
| POST | `/prestamos` | Registra un préstamo | 201 | 400, 404, 409 |
| PUT | `/prestamos/:id/devolver` | Registra la devolución | 200 | 404, 409 |
| GET | `/prestamos` | Lista los préstamos (incluye el título del libro) | 200 | — |

### Ejemplos de petición y respuesta

**Crear libro:** `POST /api/libros`

```json
{ "titulo": "El Aleph", "autor": "Jorge Luis Borges", "anio": 1949, "isbn": "9789875666474" }
```

Respuesta `201 Created`:

```json
{ "id": 1, "titulo": "El Aleph", "autor": "Jorge Luis Borges", "anio": 1949, "isbn": "9789875666474", "disponible": 1 }
```

**Listar libros por autor:** `GET /api/libros?autor=Borges`

Respuesta `200 OK`:

```json
[
  { "id": 1, "titulo": "El Aleph", "autor": "Jorge Luis Borges", "anio": 1949, "isbn": "9789875666474", "disponible": 1 }
]
```

**Obtener libro:** `GET /api/libros/1`

Respuesta `200 OK`: el objeto del libro. Si no existe, responde `404` con `{ "error": "Libro no encontrado" }`.

**Actualizar libro:** `PUT /api/libros/1`

```json
{ "titulo": "El Aleph", "autor": "Jorge Luis Borges", "anio": 1952, "isbn": "9789875666474" }
```

Respuesta `200 OK`:

```json
{ "id": 1, "titulo": "El Aleph", "autor": "Jorge Luis Borges", "anio": 1952, "isbn": "9789875666474", "disponible": 1 }
```

**Eliminar libro:** `DELETE /api/libros/2`

Respuesta `204 No Content` sin cuerpo. Si el libro tiene préstamos registrados, responde `409`.

**Registrar préstamo:** `POST /api/prestamos`

```json
{ "libro_id": 1, "nombre_usuario": "Ana" }
```

Respuesta `201 Created`. El libro pasa a `disponible: 0`.

```json
{ "id": 1, "libro_id": 1, "nombre_usuario": "Ana", "fecha_prestamo": "2026-12-05 03:21:48", "fecha_devolucion": null }
```

**Listar préstamos:** `GET /api/prestamos`

Respuesta `200 OK`:

```json
[
  { "id": 1, "libro_id": 1, "nombre_usuario": "Ana", "fecha_prestamo": "2026-12-05 03:21:48", "fecha_devolucion": null, "titulo": "El Aleph" }
]
```

**Devolver préstamo:** `PUT /api/prestamos/1/devolver`

Respuesta `200 OK`. El libro vuelve a `disponible: 1`.

```json
{ "id": 1, "libro_id": 1, "nombre_usuario": "Ana", "fecha_prestamo": "2026-12-05 03:21:48", "fecha_devolucion": "2026-12-05 03:40:10" }
```

### Formato de errores

Todos los errores responden con el mismo formato:

```json
{ "error": "mensaje" }
```

| Código | Cuándo ocurre |
|---|---|
| 400 Bad Request | Faltan `titulo` o `autor` en un libro, o `libro_id` o `nombre_usuario` en un préstamo |
| 404 Not Found | El libro, el préstamo o la ruta no existen |
| 409 Conflict | ISBN duplicado, libro no disponible, préstamo ya devuelto o libro con préstamos al intentar eliminarlo |
| 500 Internal Server Error | Error inesperado del servidor (el detalle solo se muestra en la consola) |

## Reglas de negocio

- No se puede crear un libro sin `titulo` ni `autor`.
- No se permiten ISBN duplicados.
- No se puede prestar un libro que no está disponible.
- Al prestar, `disponible` pasa a `0`; al devolver, vuelve a `1`. Ambas operaciones se hacen dentro de una transacción.
- Un préstamo no se puede devolver dos veces.
- Un middleware registra en consola el método y la ruta de cada petición.

## Pruebas

Con el servidor corriendo (`npm run dev`), hay dos formas de probar la API:

- **Postman:** importa `postman/biblioteca-api.postman_collection.json` y ejecútala con **Run collection**. Son 24 peticiones con validaciones automáticas, entre ellas 13 casos de error.
- **REST Client (VS Code):** abre `requests.http` y ejecuta las peticiones en orden con **Send Request**.

## Autor

**Diego Javier Verduzco León**
Ingeniería en Sistemas Computacionales, Universidad del Valle de México, Campus Guadalajara Sur
