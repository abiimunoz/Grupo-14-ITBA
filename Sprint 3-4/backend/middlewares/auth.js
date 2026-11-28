const jwt = require('jsonwebtoken');

// Middleware para verificar el token JWT según las pautas de autorizacionJWT.md
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Verificamos que el encabezado y el token existan
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1]; // Extraemos el token

    // 2. Verificamos el token con la clave secreta
    jwt.verify(token, process.env.JWT_SECRET, (err, decodedPayload) => {
      if (err) {
        // Si el token no es válido (expirado, alterado)
        return res.status(403).json({ message: 'Token inválido o expirado' });
      }

      // 3. Si es válido, guardamos la info del usuario en 'req.user'
      req.user = decodedPayload;
      next(); // Continuamos a la siguiente función/controlador
    });
  } else {
    // Si no hay token en la cabecera
    res.status(401).json({ message: 'No estás autenticado' });
  }
};

module.exports = verifyToken;
