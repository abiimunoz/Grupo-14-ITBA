const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middlewares/auth');

// =========================================================================
// RUTA DE REGISTRO: POST /api/auth/register (o /api/users/register)
// =========================================================================
router.post('/register', async (req, res, next) => {
  try {
    const { username, email, password, nombre } = req.body;

    // 1. Validaciones básicas de campos obligatorios
    if (!email || !password || (!username && !nombre)) {
      return res.status(400).json({
        message: 'Por favor completa todos los campos requeridos (usuario, email y contraseña).',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: 'La contraseña debe tener al menos 6 caracteres.',
      });
    }

    const finalUsername = (username || nombre).toString().trim();
    const finalEmail = email.toString().trim().toLowerCase();

    // 2. Verificamos si el usuario o email ya existen
    const existingUser = await User.findOne({
      $or: [{ email: finalEmail }, { username: finalUsername }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'El email o nombre de usuario ya está en uso.',
      });
    }

    // 3. Hasheamos la contraseña con bcrypt (10 rondas de salt)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Creamos el nuevo usuario
    const newUser = new User({
      username: finalUsername,
      nombre: nombre ? nombre.toString().trim() : finalUsername,
      email: finalEmail,
      password: hashedPassword,
    });

    // 5. Guardamos en la base de datos
    const savedUser = await newUser.save();

    // 6. Generamos el token JWT para permitir login inmediato
    const token = jwt.sign(
      {
        id: savedUser._id,
        username: savedUser.username,
        email: savedUser.email,
        rol: savedUser.rol,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // 7. Respondemos sin exponer el hash de la contraseña
    res.status(201).json({
      message: `¡Registro exitoso para ${savedUser.username}!`,
      token,
      user: {
        _id: savedUser._id,
        id: savedUser._id,
        username: savedUser.username,
        nombre: savedUser.nombre,
        email: savedUser.email,
        rol: savedUser.rol,
      },
    });
  } catch (error) {
    next(error);
  }
});

// =========================================================================
// RUTA DE LOGIN: POST /api/auth/login (o /api/users/login)
// =========================================================================
router.post('/login', async (req, res, next) => {
  try {
    const { email, username, password } = req.body;

    // 1. Validamos que venga la contraseña y al menos un identificador
    if ((!email && !username) || !password) {
      return res.status(400).json({
        message: 'Por favor ingresa tu email/usuario y contraseña.',
      });
    }

    // 2. Buscamos al usuario en la base de datos
    const identifier = (email || username).toString().trim();
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier },
      ],
    });

    if (!user) {
      return res.status(400).json({
        message: 'Credenciales inválidas. Verifica tu email o contraseña.',
      });
    }

    // 3. Comparamos la contraseña enviada con el hash guardado usando bcrypt
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(400).json({
        message: 'Credenciales inválidas. Verifica tu email o contraseña.',
      });
    }

    // 4. Generamos el token JWT con los datos relevantes
    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        email: user.email,
        rol: user.rol,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // 5. Devolvemos el token y datos del usuario (sin password)
    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        _id: user._id,
        id: user._id,
        username: user.username,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
    });
  } catch (error) {
    next(error);
  }
});

// =========================================================================
// RUTA PROTEGIDA DE PERFIL: GET /api/auth/profile y GET /api/auth/perfil
// =========================================================================
const getProfileHandler = async (req, res, next) => {
  try {
    // req.user fue asignado previamente por el middleware authMiddleware (verifyToken)
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

router.get('/profile', authMiddleware, getProfileHandler);
router.get('/perfil', authMiddleware, getProfileHandler);

module.exports = router;
