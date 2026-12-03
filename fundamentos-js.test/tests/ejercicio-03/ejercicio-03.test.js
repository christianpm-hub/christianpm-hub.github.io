const m = require('../../js/ejercicio3/script');
describe('Ejercicio 03', () => {
  test('mostrarConLog/Table no lanzan', () => {
    expect(() => { m.mostrarConLog(); m.mostrarConTable(); }).not.toThrow();
  });
});
