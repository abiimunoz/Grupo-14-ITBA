# Backend — E-commerce "Mueblería Hermanos Jota"

API RESTful completa construida con el stack MERN (Node.js, Express, MongoDB, Mongoose) con autenticación basada en JWT, contraseñas hasheadas con bcrypt, gestión de catálogo, procesamiento de pedidos del carrito de compras y pruebas unitarias automatizadas con Jest.

- 🚀 **API Pública Desplegada en Render:** [https://muebleria-hermanos-jota-backend-wbyx.onrender.com](https://muebleria-hermanos-jota-backend-wbyx.onrender.com)
- 📖 **Documentación para Frontend:** [docs/API.md](docs/API.md)

---

## 🛠️ Tecnologías y Arquitectura

- **Entorno de Ejecución:** [Node.js](https://nodejs.org/)
- **Framework Web:** [Express.js](https://expressjs.com/)
- **Base de Datos:** [MongoDB](https://www.mongodb.com/) / [MongoDB Atlas](https://www.mongodb.com/atlas) (Mongoose ODM)
- **Seguridad y Criptografía:**
  - `bcrypt` para hashing seguro de contraseñas (10 rondas de salt).
  - `jsonwebtoken` (JWT) para autenticación sin estado y autorización en cabeceras `Authorization: Bearer <token>`.
- **CORS:** Configuración segura con orígenes permitidos locales y en producción (`CLIENT_URL`).
- **Testing:** [Jest](https://jestjs.io/) con pruebas unitarias de lógica pura y utilidades.
- **Despliegue:** Preparado para [Render](https://render.com/).

---

## 📁 Estructura del Proyecto

```text
backend/
├── data/
│   └── productos.js          # Catálogo inicial de productos para sembrado (seed)
├── middlewares/
│   ├── auth.js               # Middleware de verificación y validación de JWT
│   ├── errorHandler.js       # Manejo centralizado de errores
│   ├── logger.js             # Logger de peticiones HTTP
│   └── notFound.js           # Manejador de rutas no encontradas (404)
├── models/
│   ├── Order.js              # Esquema de Mongoose para Pedidos / Compras
│   ├── Product.js            # Esquema de Mongoose para Productos del Catálogo
│   └── User.js               # Esquema de Mongoose para Usuarios
├── routes/
│   ├── auth.js               # Rutas de registro, login y perfil
│   ├── pedidos.js            # Rutas para crear pedidos y ver historial
│   └── productos.js          # CRUD de productos
├── utils/
│   ├── cart.js               # Lógica pura del carrito (cálculo de totales, descuentos)
│   ├── cart.test.js          # Pruebas unitarias de lógica del carrito
│   ├── math.js               # Función matemática de referencia
│   └── math.test.js          # Pruebas unitarias en Jest
├── .env.example              # Plantilla de variables de entorno
├── db.js                     # Conexión a MongoDB con Mongoose
├── package.json              # Dependencias y scripts
├── seed.js                   # Script para poblar la base de datos
└── server.js                 # Servidor principal y montaje de middlewares y rutas
```

---

## 🚀 Endpoints de la API

### 1. Autenticación (`/api/auth` o `/api/users`)
| Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | Público | Registra un nuevo usuario con contraseña hasheada. Retorna token JWT. |
| `POST` | `/api/auth/login` | Público | Valida credenciales contra MongoDB y devuelve token JWT. |
| `GET` | `/api/auth/profile` | **Protegido (JWT)** | Retorna los datos del usuario autenticado (para la vista `/perfil`). |

### 2. Pedidos y Compras (`/api/pedidos` o `/api/orders`)
| Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/pedidos` | **Protegido (JWT)** | Finaliza la compra y registra el pedido asociándolo al usuario del token. |
| `GET` | `/api/pedidos/mis-pedidos` | **Protegido (JWT)** | Obtiene el historial de compras del usuario autenticado (`/mis-pedidos`). |
| `GET` | `/api/pedidos/:id` | **Protegido (JWT)** | Obtiene el detalle de una orden de compra. |

### 3. Productos del Catálogo (`/api/productos` o `/api/products`)
| Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/productos` | Público | Devuelve todos los productos del catálogo. |
| `GET` | `/api/productos/:id` | Público | Devuelve el detalle de un producto por su `_id`. |
| `POST` | `/api/productos` | Público/Admin | Crea un nuevo producto. |
| `PUT` | `/api/productos/:id` | Público/Admin | Actualiza un producto existente. |
| `DELETE` | `/api/productos/:id` | Público/Admin | Elimina un producto. |

---

## 🧪 Pruebas Automatizadas

Para ejecutar las pruebas unitarias con Jest:

```bash
npm test
```

---

## 🌐 Guía de Despliegue

### Paso 1: Configurar MongoDB Atlas (Nube)
1. Inicia sesión en [MongoDB Atlas](https://www.mongodb.com/atlas) y crea un clúster gratuito **M0**.
2. En **Database Access**, crea un usuario con rol de lectura y escritura.
3. En **Network Access**, agrega la IP `0.0.0.0/0` (permitir acceso desde cualquier IP).
4. Obtén tu cadena de conexión URI (ejemplo: `mongodb+srv://<usuario>:<password>@cluster0.abcde.mongodb.net/muebleria?retryWrites=true&w=majority`).
5. (Opcional): Corre `npm run seed` localmente configurando esa URI en tu `.env` para poblar los productos iniciales en la nube.

### Paso 2: Despliegue en Render
1. En [Render.com](https://render.com/), crea un nuevo **Web Service**.
2. Conecta tu repositorio de GitHub.
3. Configura los parámetros del servicio:
   - **Root Directory:** `Sprint 3-4/backend` (o la ruta a la carpeta backend en tu repositorio).
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. En **Environment Variables**, agrega:
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (o dejar que Render asigne el puerto por defecto)
   - `MONGO_URI`: `mongodb+srv://...` (tu URI de MongoDB Atlas)
   - `JWT_SECRET`: `tu_clave_secreta_super_segura`
   - `CLIENT_URL`: URL de tu frontend desplegado en Vercel o Netlify (o `*` temporalmente)
5. Haz clic en **Create Web Service**. ¡Listo! Una vez finalizado el build, tu API estará pública y disponible en línea.
