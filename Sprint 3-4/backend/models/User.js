const mongoose = require('mongoose');

// Esquema de Usuario siguiendo las pautas de hashing y autenticación
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'El nombre de usuario es obligatorio'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'La contraseña es obligatoria'],
    },
    // Campo opcional para guardar el nombre o nombre completo si se envía
    nombre: {
      type: String,
      trim: true,
    },
    // Rol para distinguir clientes de administradores (por defecto 'cliente')
    rol: {
      type: String,
      enum: ['cliente', 'admin'],
      default: 'cliente',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
