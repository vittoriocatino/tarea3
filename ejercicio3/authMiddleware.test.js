const { authMiddleware, generateToken, SECRET_KEY } = require('./authMiddleware');
const jwt = require('jsonwebtoken');

describe('Pruebas del authMiddleware', () => {
  let req, res, next;

  beforeEach(() => {
    // Mock de request, response y next
    req = {
      headers: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
  });

  describe('Validación de token', () => {
    test('debe responder 401 si no existe el header Authorization', () => {
      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ 
        error: 'Token no proporcionado' 
      });
      expect(next).not.toHaveBeenCalled();
    });

    test('debe responder 401 si el token es inválido', () => {
      req.headers.authorization = 'Bearer token_invalido';

      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ 
        error: 'Token inválido' 
      });
      expect(next).not.toHaveBeenCalled();
    });

    test('debe responder 401 si el token está mal formado', () => {
      req.headers.authorization = 'InvalidFormat';

      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ 
        error: 'Token inválido' 
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Token válido', () => {
    test('debe llamar a next() si el token es válido', () => {
      const payload = { id: 1, username: 'testuser' };
      const token = generateToken(payload);
      req.headers.authorization = `Bearer ${token}`;

      authMiddleware(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    test('debe agregar el usuario a req.user si el token es válido', () => {
      const payload = { id: 1, username: 'testuser' };
      const token = generateToken(payload);
      req.headers.authorization = `Bearer ${token}`;

      authMiddleware(req, res, next);

      expect(req.user).toBeDefined();
      expect(req.user.id).toBe(1);
      expect(req.user.username).toBe('testuser');
    });

    test('debe funcionar con token sin prefijo Bearer', () => {
      const payload = { id: 2, username: 'anotheruser' };
      const token = generateToken(payload);
      req.headers.authorization = token;

      authMiddleware(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.user).toBeDefined();
    });
  });

  describe('Función next()', () => {
    test('debe ejecutar la función next del middleware con token válido', () => {
      const token = generateToken({ id: 1 });
      req.headers.authorization = `Bearer ${token}`;

      authMiddleware(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
    });

    test('no debe ejecutar next() si no hay token', () => {
      authMiddleware(req, res, next);

      expect(next).not.toHaveBeenCalled();
    });
  });

});
