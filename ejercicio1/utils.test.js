const { suma, resta, multiplica, divide } = require('./utils');

describe('Pruebas de funciones matemáticas', () => {
  
  describe('suma', () => {
    test('debe sumar dos números positivos correctamente', () => {
      expect(suma(2, 3)).toBe(5);
    });

    test('debe sumar números negativos correctamente', () => {
      expect(suma(-5, -3)).toBe(-8);
    });

    test('debe sumar un número positivo y uno negativo', () => {
      expect(suma(10, -5)).toBe(5);
    });

    test('debe sumar cero correctamente', () => {
      expect(suma(5, 0)).toBe(5);
    });

    it('debe manejar números decimales', () => {
      expect(suma(2.5, 3.7)).toBeCloseTo(6.2);
    });
  });

  describe('resta', () => {
    test('debe restar dos números positivos correctamente', () => {
      expect(resta(10, 3)).toBe(7);
    });

    test('debe restar números negativos correctamente', () => {
      expect(resta(-5, -3)).toBe(-2);
    });

    test('debe restar un número negativo de uno positivo', () => {
      expect(resta(10, -5)).toBe(15);
    });

    test('debe restar cero correctamente', () => {
      expect(resta(5, 0)).toBe(5);
    });

    it('debe manejar números decimales', () => {
      expect(resta(10.5, 3.2)).toBeCloseTo(7.3);
    });
  });

  describe('multiplica', () => {
    test('debe multiplicar dos números positivos correctamente', () => {
      expect(multiplica(4, 5)).toBe(20);
    });

    test('debe multiplicar números negativos correctamente', () => {
      expect(multiplica(-3, -4)).toBe(12);
    });

    test('debe multiplicar un número positivo por uno negativo', () => {
      expect(multiplica(5, -3)).toBe(-15);
    });

    test('debe multiplicar por cero correctamente', () => {
      expect(multiplica(5, 0)).toBe(0);
    });

    it('debe manejar números decimales', () => {
      expect(multiplica(2.5, 4)).toBeCloseTo(10);
    });

    test('debe multiplicar por uno correctamente', () => {
      expect(multiplica(7, 1)).toBe(7);
    });
  });

  describe('divide', () => {
    test('debe dividir dos números positivos correctamente', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('debe dividir números negativos correctamente', () => {
      expect(divide(-10, -2)).toBe(5);
    });

    test('debe dividir un número positivo por uno negativo', () => {
      expect(divide(10, -2)).toBe(-5);
    });

    it('debe manejar números decimales', () => {
      expect(divide(10, 4)).toBeCloseTo(2.5);
    });

    test('debe lanzar error al dividir por cero', () => {
      expect(() => divide(10, 0)).toThrow('No se puede dividir por cero');
    });

    test('debe dividir cero entre un número', () => {
      expect(divide(0, 5)).toBe(0);
    });

    test('debe dividir por uno correctamente', () => {
      expect(divide(7, 1)).toBe(7);
    });
  });

});
