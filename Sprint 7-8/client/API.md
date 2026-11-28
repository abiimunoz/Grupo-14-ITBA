# 📖 Documentación de la API — Mueblería Hermanos Jota

Guía completa para desarrolladores frontend. Contiene todos los endpoints disponibles, formatos de solicitud, encabezados de autenticación y ejemplos prácticos de llamadas con `fetch` en React.

---

## 🌐 URLs Base del Servidor

- **Producción (Render):** `https://muebleria-hermanos-jota-backend-wbyx.onrender.com`
- **Desarrollo (Local):** `http://localhost:3001` (o `http://localhost:3000`)

> 💡 **Nota de compatibilidad:** Para facilitar la integración con el frontend, todos los endpoints cuentan con alias tanto en español como en inglés (por ejemplo, `/api/auth` y `/api/users`, `/api/pedidos` y `/api/orders`, `/api/productos` y `/api/products`).

---

## 🔐 Autenticación y Encabezados (Headers)

Para las rutas **protegidas**, el frontend debe incluir el token JWT recibido en el Login dentro del encabezado `Authorization` con el esquema `Bearer`:

```javascript
headers: {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
}
```

- Si el token no se envía en una ruta protegida: `401 Unauthorized` (`"No estás autenticado"`).
- Si el token es inválido o expiró: `403 Forbidden` (`"Token inválido o expirado"`).

---

## 1. Módulo de Autenticación y Usuarios (`/api/auth` o `/api/users`)

### 1.1. Registro de Usuario
Crea una nueva cuenta de cliente con contraseña hasheada y retorna el usuario junto con su token JWT de sesión para habilitar login inmediato.

- **Método:** `POST`
- **Ruta:** `/api/auth/register` (o `/api/users/register`)
- **Acceso:** Público
- **Body (JSON):**
  ```json
  {
    "username": "juan_perez",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "password": "miPasswordSeguro123"
  }
  ```
  *(Nota: La contraseña debe tener al menos 6 caracteres).*

- **Respuesta Exitosa (`201 Created`):**
  ```json
  {
    "message": "¡Registro exitoso para juan_perez!",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "6747b0a2c9d3e4f123456789",
      "id": "6747b0a2c9d3e4f123456789",
      "username": "juan_perez",
      "nombre": "Juan Pérez",
      "email": "juan@example.com",
      "rol": "cliente"
    }
  }
  ```

---

### 1.2. Inicio de Sesión (Login)
Valida credenciales contra la base de datos y retorna el token JWT junto con la información del usuario.

- **Método:** `POST`
- **Ruta:** `/api/auth/login` (o `/api/users/login`)
- **Acceso:** Público
- **Body (JSON):**
  ```json
  {
    "email": "juan@example.com",
    "password": "miPasswordSeguro123"
  }
  ```
  *(También se permite enviar `"username"` en lugar de `"email"`).*

- **Respuesta Exitosa (`200 OK`):**
  ```json
  {
    "message": "Inicio de sesión exitoso",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "6747b0a2c9d3e4f123456789",
      "id": "6747b0a2c9d3e4f123456789",
      "username": "juan_perez",
      "nombre": "Juan Pérez",
      "email": "juan@example.com",
      "rol": "cliente"
    }
  }
  ```

---

### 1.3. Perfil del Usuario Autenticado
Obtiene los datos del usuario conectado a partir de su token JWT. Ideal para inicializar el estado en el frontend o nutrir la vista `/perfil`.

- **Método:** `GET`
- **Ruta:** `/api/auth/profile` o `/api/auth/perfil` (o `/api/users/profile`)
- **Acceso:** 🔒 **Protegido con JWT**
- **Headers Requeridos:** `Authorization: Bearer <token>`
- **Respuesta Exitosa (`200 OK`):**
  ```json
  {
    "_id": "6747b0a2c9d3e4f123456789",
    "username": "juan_perez",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "cliente",
    "createdAt": "2026-11-27T22:00:00.000Z"
  }
  ```

---

## 2. Módulo de Pedidos y Compras (`/api/pedidos` o `/api/orders`)

### 2.1. Crear Pedido / Finalizar Compra
Toma los productos del carrito de compras y registra el pedido asociándolo automáticamente al usuario autenticado mediante su token JWT.

- **Método:** `POST`
- **Ruta:** `/api/pedidos` (o `/api/orders`)
- **Acceso:** 🔒 **Protegido con JWT**
- **Headers Requeridos:** `Authorization: Bearer <token>`
- **Body (JSON):** Acepta los ítems del carrito directamente (soporta claves en español o inglés como `precio`/`price`, `cantidad`/`quantity`, `nombre`/`name`):
  ```json
  {
    "cartItems": [
      {
        "producto": "6747a8bc9d3e4f0011223344",
        "nombre": "Mesa de Centro Nórdica",
        "precio": 45000,
        "cantidad": 1,
        "imagenUrl": "https://..."
      },
      {
        "producto": "6747a8bc9d3e4f0011223355",
        "nombre": "Sillas Córdoba (Pack x2)",
        "precio": 32000,
        "cantidad": 2
      }
    ],
    "direccionEnvio": "Av. Corrientes 1234, CABA"
  }
  ```
  *(Nota: El total se calcula y valida de forma automática en el backend sumando `precio * cantidad`).*

- **Respuesta Exitosa (`201 Created`):**
  ```json
  {
    "message": "¡Pedido registrado con éxito!",
    "pedido": {
      "_id": "6747c34d12a3456789012345",
      "usuario": "6747b0a2c9d3e4f123456789",
      "items": [
        {
          "producto": "6747a8bc9d3e4f0011223344",
          "nombre": "Mesa de Centro Nórdica",
          "precio": 45000,
          "cantidad": 1,
          "imagenUrl": "https://..."
        },
        {
          "producto": "6747a8bc9d3e4f0011223355",
          "nombre": "Sillas Córdoba (Pack x2)",
          "precio": 32000,
          "cantidad": 2,
          "imagenUrl": ""
        }
      ],
      "total": 109000,
      "estado": "pagado",
      "direccionEnvio": "Av. Corrientes 1234, CABA",
      "createdAt": "2026-11-27T23:00:00.000Z"
    }
  }
  ```

---

### 2.2. Obtener Historial de Pedidos (`/mis-pedidos`)
Devuelve exclusivamente las órdenes de compra que pertenecen al usuario que inició sesión.

- **Método:** `GET`
- **Ruta:** `/api/pedidos/mis-pedidos` (o `/api/orders/my-orders`)
- **Acceso:** 🔒 **Protegido con JWT**
- **Headers Requeridos:** `Authorization: Bearer <token>`
- **Respuesta Exitosa (`200 OK`):**
  ```json
  [
    {
      "_id": "6747c34d12a3456789012345",
      "items": [
        {
          "nombre": "Mesa de Centro Nórdica",
          "precio": 45000,
          "cantidad": 1
        }
      ],
      "total": 45000,
      "estado": "pagado",
      "direccionEnvio": "Av. Corrientes 1234, CABA",
      "createdAt": "2026-11-27T23:00:00.000Z"
    }
  ]
  ```

---

## 3. Módulo de Productos del Catálogo (`/api/productos` o `/api/products`)

### 3.1. Obtener Todos los Productos
- **Método:** `GET`
- **Ruta:** `/api/productos` (o `/api/products`)
- **Acceso:** Público
- **Respuesta Exitosa (`200 OK`):** Array de productos del catálogo:
  ```json
  [
    {
      "_id": "6747a8bc9d3e4f0011223344",
      "nombre": "Sofá Patagonia 3 Cuerpos",
      "descripcion": "Estructura de madera maciza tapizada en lino.",
      "precio": 120000,
      "stock": 10,
      "imagenUrl": "/assets/img/Sillón Copacabana.jpg",
      "categoria": "Living",
      "specs": []
    }
  ]
  ```

### 3.2. Obtener un Producto por ID
- **Método:** `GET`
- **Ruta:** `/api/productos/:id` (o `/api/products/:id`)
- **Acceso:** Público
- **Respuesta Exitosa (`200 OK`):** Objeto con el producto individual.

---

## 💻 Ejemplos de Implementación en React

### Ejemplo 1: Iniciar Sesión (Login) y Guardar Token

```javascript
const login = async (email, password) => {
  const API_URL = 'https://muebleria-hermanos-jota-backend-wbyx.onrender.com';

  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al iniciar sesión');
  }

  // Guardamos el token en localStorage para mantener sesión activa
  localStorage.setItem('authToken', data.token);
  return data.user;
};
```

---

### Ejemplo 2: Finalizar Compra con Carrito y JWT

```javascript
const finalizarCompra = async (cartItems, direccionEnvio) => {
  const API_URL = 'https://muebleria-hermanos-jota-backend-wbyx.onrender.com';
  const token = localStorage.getItem('authToken');

  if (!token) {
    alert('Debes iniciar sesión para finalizar la compra');
    return;
  }

  const response = await fetch(`${API_URL}/api/pedidos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`, // Enviamos el JWT aquí
    },
    body: JSON.stringify({
      cartItems: cartItems,
      direccionEnvio: direccionEnvio,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al procesar el pedido');
  }

  alert('¡Compra realizada con éxito!');
  // Aquí vacías el carrito en el contexto global
  return data.pedido;
};
```

---

### Ejemplo 3: Consultar "Mis Pedidos"

```javascript
const obtenerMisPedidos = async () => {
  const API_URL = 'https://muebleria-hermanos-jota-backend-wbyx.onrender.com';
  const token = localStorage.getItem('authToken');

  const response = await fetch(`${API_URL}/api/pedidos/mis-pedidos`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('No se pudieron obtener los pedidos');
  }

  const pedidos = await response.json();
  return pedidos;
};
```
