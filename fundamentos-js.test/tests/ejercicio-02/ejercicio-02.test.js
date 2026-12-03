const m = require('../../js/ejercicio2/script');
describe('Ejercicio 02', () => {
  test('generarArray no lanza', () => {
    expect(() => m.generarArray()).not.toThrow();
  });
});
