const request = require('supertest');
const app = require('./server');

describe('Pruebas del endpoint /test', () => {
  
  test('debe responder con status 200', async () => {
    const response = await request(app).get('/test');
    expect(response.status).toBe(200);
  });

  test('debe responder con Content-Type application/json', async () => {
    const response = await request(app).get('/test');
    expect(response.headers['content-type']).toMatch(/json/);
  });

  test('debe responder con el mensaje correcto', async () => {
    const response = await request(app).get('/test');
    expect(response.body).toEqual({ mensaje: 'ok' });
  });

  test('debe tener la propiedad mensaje en la respuesta', async () => {
    const response = await request(app).get('/test');
    expect(response.body).toHaveProperty('mensaje');
  });

  test('el valor de mensaje debe ser "ok"', async () => {
    const response = await request(app).get('/test');
    expect(response.body.mensaje).toBe('ok');
  });

});
