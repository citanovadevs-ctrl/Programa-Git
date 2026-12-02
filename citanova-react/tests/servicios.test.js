import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SERVICIOS, buscarServicio } from '../src/data/servicios.js';

test('El catálogo contiene tres servicios con identificadores únicos', () => {
  assert.equal(SERVICIOS.length, 3);
  assert.equal(new Set(SERVICIOS.map(servicio => servicio.id)).size, 3);
});
test('Recupera el servicio seleccionado', () => {
  assert.equal(buscarServicio('srv2').nombre, 'Manicure');
});
test('No acepta un servicio inexistente o vacío', () => {
  assert.equal(buscarServicio('no-existe'), null);
  assert.equal(buscarServicio(null), null);
  assert.equal(buscarServicio(''), null);
});
