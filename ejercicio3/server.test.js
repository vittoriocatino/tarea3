const request = require('supertest');
const app = require('./server');
const { generateToken } = require('./authMiddleware');

describe('Pruebas del endpoint /admin', () => {

  describe('Sin autenticación', () => {
    test('debe responder 401 si no se proporciona token', async () => {
      const response = await request(app).get('/admin');
      
      expect(response.status).toBe(401);
    });

    test('debe responder con error si no hay token', async () => {
      const response = await request(app).get('/admin');
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Token no proporcionado');
    });
  });

  describe('Con token inválido', () => {
    test('debe responder 401 si el token es inválido', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', 'Bearer token_invalido');
      
      expect(response.status).toBe(401);
    });

    test('debe responder con error si el token es inválido', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', 'Bearer token_invalido');
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Token inválido');
    });

    test('debe responder 401 con token mal formado', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', 'InvalidToken123');
      
      expect(response.status).toBe(401);
    });
  });

  describe('Con token válido', () => {
    let validToken;

    beforeEach(() => {
      // Generar un token válido antes de cada prueba
      validToken = generateToken({ 
        id: 1, 
        username: 'admin',
        role: 'admin' 
      });
    });

    test('debe responder 200 si el token es válido', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${validToken}`);
      
      expect(response.status).toBe(200);
    });

    test('debe responder con Content-Type application/json', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${validToken}`);
      
      expect(response.headers['content-type']).toMatch(/json/);
    });

    test('debe responder con { mensaje: "ok" }', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${validToken}`);
      
      expect(response.body).toEqual({ mensaje: 'ok' });
    });

    test('debe tener la propiedad mensaje en la respuesta', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${validToken}`);
      
      expect(response.body).toHaveProperty('mensaje');
    });

    test('el valor de mensaje debe ser "ok"', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${validToken}`);
      
      expect(response.body.mensaje).toBe('ok');
    });

    test('debe funcionar sin el prefijo Bearer', async () => {
      const response = await request(app)
        .get('/admin')
        .set('Authorization', validToken);
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ mensaje: 'ok' });
    });
  });

});
