// Función de utilidad simple matemática según el ejemplo de jest.md
const sumar = (a, b) => {
  if (typeof a !== 'number' || typeof b !== 'number') {
    return null;
  }
  return a + b;
};

module.exports = { sumar };
