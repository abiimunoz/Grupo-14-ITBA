# Grupo-14-ITBA

# E-commerce Mueblería Hermanos Jota

## Integrantes
- Abigail Muñoz
- Alejo Barugel
- Amalia Irurueta
- Gonza Vita
- Juan Cruz Sosa Guevara

## Links del Proyecto
- **Web (Sprints 7 y 8, versión final):** https://<completar>.vercel.app
- **API en producción (Render):** https://muebleria-hermanos-jota-backend-wbyx.onrender.com
- **GitHub:** https://github.com/abiimunoz/Grupo-14-ITBA
- Versiones anteriores: [Sprints 1 y 2](https://grupo-14-itba-gamma.vercel.app/) · [Sprints 5 y 6](https://grupo14sprint56.vercel.app/)

> El backend está en el plan gratuito de Render: si estuvo un rato sin uso, la primera petición puede tardar hasta un minuto mientras el servidor arranca.

## Descripción
Sitio web de e-commerce que simula la experiencia de compra de una mueblería, construido con el stack MERN (MongoDB, Express, React y Node.js).

El proyecto fue creciendo sprint a sprint:

| Sprint | Qué se agregó |
|---|---|
| 1 y 2 | Sitio estático con HTML, CSS y JavaScript |
| 3 y 4 | Frontend en React que consume una API propia con Node.js y Express |
| 5 y 6 | Persistencia en MongoDB Atlas y CRUD completo de productos |
| 7 y 8 | Registro y login con bcrypt y JWT, rutas protegidas, estado global con Context API, pedidos asociados al usuario y despliegue en la nube |

### Funcionalidades
- Página de inicio con la presentación de la marca
- Catálogo de productos cargado desde la API, con buscador por nombre o categoría
- Vista de detalle de cada producto
- **Registro (`/registro`) e inicio de sesión (`/login`)**: la contraseña se hashea con bcrypt en el backend y el login devuelve un JWT
- **Sesión persistente**: el token se guarda en `localStorage` y el usuario sigue logueado al recargar la página
- **Navegación condicional**: la barra muestra "Iniciar sesión / Registrarse" o "Perfil / Mis pedidos / Cerrar sesión" según el estado de la sesión
- **Rutas protegidas**: `/perfil` y `/mis-pedidos` redirigen a `/login` si no hay sesión
- **Carrito global** con Context API, persistido en `localStorage`, con contador en la barra de navegación
- **Finalizar compra**: solo con sesión iniciada; el pedido se envía con el JWT y queda asociado al usuario. El carrito se vacía tras un pedido exitoso
- **Mis pedidos**: historial de compras del usuario logueado
- **Administración de productos** (alta, edición y baja): visible y accesible solo para usuarios con rol `admin`; las peticiones se envían con el JWT
- Formulario de contacto con mensaje de confirmación

## Estructura del repositorio
```
Grupo-14-ITBA/
├── Sprint 1-2/            Sitio estático (HTML, CSS y JavaScript)
├── Sprint 3-4/
│   ├── backend/           API REST (versión final, usada también en Sprints 7-8)
│   │   ├── data/              Productos iniciales para el seed
│   │   ├── middlewares/       auth (verificación de JWT), logger, 404 y manejo de errores
│   │   ├── models/            Modelos Mongoose: Product, User y Order
│   │   ├── routes/            auth.js, productos.js y pedidos.js
│   │   ├── utils/             Cálculo del total del carrito (con tests en Jest)
│   │   ├── db.js              Conexión a MongoDB
│   │   ├── seed.js            Carga inicial de productos
│   │   └── server.js          Servidor Express y configuración de CORS
│   └── client/            Aplicación de React (Sprints 3-4)
├── Sprint 5-6/
│   ├── backend/           API con CRUD de productos (Sprints 5-6)
│   └── client/            Aplicación de React con CRUD completo (Sprints 5-6)
└── Sprint 7-8/
    └── client/            Aplicación de React final (versión desplegada)
        └── src/
            ├── components/    NavBar, catálogo, detalle, formulario y ProtectedRoute
            ├── context/       AuthContext (sesión) y CartContext (carrito)
            ├── pages/         Login, Registro, Perfil, Mis pedidos, Carrito, Crear/Editar producto
            └── utils/         URL de la API y helpers
```

> **Nota:** el backend de la versión final vive en `Sprint 3-4/backend`. Ahí se fueron sumando la autenticación, los usuarios y los pedidos, y es la carpeta que está desplegada en Render.

## Tecnologías utilizadas

### Frontend
- **React** — componentes, hooks (`useState`, `useEffect`, `useContext`)
- **Context API** — estado global de autenticación (`AuthContext`) y carrito (`CartContext`)
- **React Router** — navegación y rutas protegidas con el componente `ProtectedRoute`
- **Vite** — servidor de desarrollo y build
- **CSS3** — diseño responsivo con Flexbox y Grid

### Backend
- **Node.js** y **Express** — servidor y API RESTful
- **MongoDB Atlas** y **Mongoose** — base de datos y modelado
- **bcrypt** — hasheo de contraseñas
- **jsonwebtoken (JWT)** — autenticación sin estado
- **Middlewares propios** — verificación de token, logging, rutas no encontradas (404) y manejo centralizado de errores
- **dotenv**, **CORS**, **nodemon** y **Jest**

### Despliegue
- **Render** — backend
- **Vercel** — frontend
- **MongoDB Atlas** — base de datos en la nube

## Cómo ejecutar el proyecto en local
Hace falta tener instalado [Node.js](https://nodejs.org/). El backend y el frontend se levantan por separado, cada uno en su terminal.

1. Cloná el repositorio

   ```bash
   git clone https://github.com/abiimunoz/Grupo-14-ITBA.git
   cd Grupo-14-ITBA
   ```

2. Configurá y levantá el backend

   ```bash
   cd "Sprint 3-4/backend"
   npm install
   ```

   Creá un archivo `.env` en `Sprint 3-4/backend/` basándote en `.env.example`:
   ```env
   PORT=3001
   MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/muebleria?retryWrites=true&w=majority
   CLIENT_URL=http://localhost:5173
   JWT_SECRET=una_clave_secreta_larga
   ```
   *(Si usás MongoDB en local: `MONGO_URI=mongodb://127.0.0.1:27017/muebleria`)*

   Cargá el catálogo inicial de productos y levantá el servidor:
   ```bash
   npm run seed
   npm run dev
   ```
   Queda corriendo en http://localhost:3001. Los tests se corren con `npm test`.

3. En otra terminal, levantá el frontend

   ```bash
   cd "Sprint 7-8/client"
   npm install
   ```

   Creá un archivo `.env` en `Sprint 7-8/client/` basándote en `.env.example`:
   ```env
   VITE_API_URL=http://localhost:3001
   ```
   *(Si lo dejás vacío, las peticiones a `/api` pasan por el proxy de `vite.config.js` hacia `http://localhost:3001`.)*

   ```bash
   npm run dev
   ```

4. Abrí http://localhost:5173 en el navegador

### Usuario administrador
Todos los usuarios se registran con rol `cliente`. Para tener un administrador, registrá un usuario y cambiá su campo `rol` a `"admin"` en la colección `users` de MongoDB. Después cerrá sesión y volvé a entrar para que el frontend tome el nuevo rol.

## API RESTful
Las rutas protegidas requieren el header `Authorization: Bearer <token>`. Sin token se responde `401`; con un token inválido o vencido, `403`. La documentación completa con ejemplos está en [`Sprint 7-8/client/API.md`](Sprint%207-8/client/API.md).

Todas las rutas tienen alias en inglés: `/api/users`, `/api/products` y `/api/orders`.

### Autenticación — `/api/auth`
| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| **POST** | `/api/auth/register` | Público | Crea un usuario (contraseña hasheada con bcrypt) y devuelve el usuario y un JWT |
| **POST** | `/api/auth/login` | Público | Valida email (o username) y contraseña, y devuelve el usuario y un JWT |
| **GET** | `/api/auth/profile` | 🔒 JWT | Devuelve los datos del usuario logueado |

### Pedidos — `/api/pedidos`
| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| **POST** | `/api/pedidos` | 🔒 JWT | Crea un pedido con los ítems del carrito y lo asocia al usuario del token. El total se calcula en el backend |
| **GET** | `/api/pedidos/mis-pedidos` | 🔒 JWT | Historial de pedidos del usuario logueado |
| **GET** | `/api/pedidos` | 🔒 JWT | Pedidos del usuario (todos los pedidos si es `admin`) |
| **GET** | `/api/pedidos/:id` | 🔒 JWT | Detalle de un pedido propio (o de cualquiera si es `admin`) |

Ejemplo de cuerpo para `POST /api/pedidos`:
```json
{
  "cartItems": [
    { "producto": "6747a8bc9d3e4f0011223344", "nombre": "Mesa de Centro Nórdica", "precio": 45000, "cantidad": 1 }
  ],
  "direccionEnvio": "Av. Corrientes 1234, CABA"
}
```

### Productos — `/api/productos`
| Método | Ruta | Status éxito | Status error | Descripción |
|---|---|---|---|---|
| **GET** | `/api/productos` | `200` | `500` | Listado completo de productos |
| **GET** | `/api/productos/:id` | `200` | `400` / `404` | Un producto por su `_id` |
| **POST** | `/api/productos` | `201` | `400` | Crea un producto |
| **PUT** | `/api/productos/:id` | `200` | `400` / `404` | Actualiza un producto |
| **DELETE** | `/api/productos/:id` | `200` | `400` / `404` | Elimina un producto |

Ejemplo de cuerpo para `POST` y `PUT`:
```json
{
  "nombre": "Mesa Ratona Nogal",
  "descripcion": "Mesa ratona de centro con acabado natural y patas metálicas.",
  "precio": 85000,
  "stock": 15,
  "imagenUrl": "assets/img/Mesa de Centro Araucaria.png",
  "categoria": "Living"
}
```

*Validaciones:* `nombre` y `precio` son obligatorios y `stock` vale `0` por defecto. Si el `id` no es un ObjectId válido se responde `400`, y si el producto no existe, `404`.

## Despliegue en producción

### Backend — Render
- **Servicio:** Web Service
- **Root Directory:** `Sprint 3-4/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Variables de entorno:** `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `PORT=10000`, `CLIENT_URL=https://<frontend>.vercel.app`

### Frontend — Vercel
- **Root Directory:** `Sprint 7-8/client`
- **Framework Preset:** Vite (Build Command `npm run build`, Output Directory `dist`)
- **Variables de entorno:** `VITE_API_URL=https://muebleria-hermanos-jota-backend-wbyx.onrender.com`
- `vercel.json` redirige todas las rutas a `index.html` para que funcionen las rutas de React Router al recargar la página

### Base de datos — MongoDB Atlas
Cluster en la nube con las colecciones `products`, `users` y `orders`. El acceso desde Render se habilita en **Network Access** de Atlas.

## Sprints 1 y 2
La primera versión del sitio está en la carpeta `Sprint 1-2`. Para verla, abrí `Sprint 1-2/index.html` con Live Server (o cualquier servidor local).
