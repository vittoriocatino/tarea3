const jwt = require('jsonwebtoken');

// Clave secreta para firmar y verificar tokens
const SECRET_KEY = 'mi_clave_secreta_super_segura';

/**
 * Middleware de autenticación
 * Valida el token JWT del header Authorization
 * y agrega el usuario decodificado a req.user
 */
function authMiddleware(req, res, next) {
  try {
    // Obtener el header Authorization
    const authHeader = req.headers.authorization;

    // Verificar si existe el header
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'Token no proporcionado' 
      });
    }

    // Extraer el token (formato: "Bearer TOKEN")
    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.slice(7) 
      : authHeader;

    // Verificar y decodificar el token
    const decoded = jwt.verify(token, SECRET_KEY);

    // Agregar el usuario al request
    req.user = decoded;

    // Continuar con el siguiente middleware o ruta
    next();
  } catch (error) {
    // Token inválido o expirado
    return res.status(401).json({ 
      error: 'Token inválido' 
    });
  }
}

/**
 * Función auxiliar para generar tokens (útil para pruebas)
 */
function generateToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
}

module.exports = {
  authMiddleware,
  generateToken,
  SECRET_KEY
};
