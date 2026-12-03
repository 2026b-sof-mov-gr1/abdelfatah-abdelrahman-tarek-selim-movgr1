import assert from 'node:assert/strict';
import test from 'node:test';
import { getBrands } from './data/brands.js';
import { getModels } from './data/models.js';
import { getProducts, products } from './data/products.js';
import { getAssistantReply, greeting } from './services/assistant.js';

test('greeting uses the selected device', () => {
  assert.equal(
    greeting({ noun: 'refrigeradora' }, { name: 'Samsung' }, { code: 'RT38K5930S8' }),
    '¡Hola! Soy SmartGuide AI. Estoy aquí para ayudarte con tu refrigeradora Samsung RT38K5930S8. ¿Qué problema presenta?',
  );
});

test('products stay inside the selected category', () => {
  const kitchen = getProducts('kitchen').map((item) => item.name);
  assert.deepEqual(kitchen, [
    'Refrigeradoras',
    'Cocinas',
    'Hornos',
    'Microondas',
    'Freidoras de aire',
  ]);
  assert.equal(kitchen.includes('Lavadoras'), false);
  for (const categoryId of ['laundry', 'kitchen', 'tv', 'computers']) {
    assert.ok(getProducts(categoryId).length > 0);
  }
});

test('fridge brands follow the screen and every product has models', () => {
  assert.deepEqual(
    getBrands('fridge').map((item) => item.name),
    ['Samsung', 'LG', 'Mabe', 'Whirlpool', 'Hisense', 'Indurama'],
  );
  for (const product of products) {
    const brands = getBrands(product.id);
    assert.ok(brands.length > 0, product.id);
    for (const brand of brands) {
      assert.ok(brand);
      assert.ok(getModels(product, brand).length > 0, `${product.id} ${brand.id}`);
    }
  }
});

test('samsung fridge models include the flow and the brief examples', () => {
  const codes = getModels({ id: 'fridge' }, { id: 'samsung', name: 'Samsung' }).map((item) => item.code);
  assert.deepEqual(codes.slice(0, 5), [
    'RT38K5930S8',
    'RT35K5932S8',
    'RT29K5030S8',
    'RB34A7B5E22',
    'RF28R7351SR',
  ]);
  assert.ok(codes.includes('RT29K571JS8'));
  assert.ok(codes.includes('RT35K5530S8'));
});

test('cooling reply names the model and gives steps', () => {
  const text = getAssistantReply(
    {
      category: { name: 'Electrodomésticos' },
      product: { noun: 'refrigeradora' },
      brand: { name: 'Samsung' },
      model: { code: 'RT38K5930S8' },
    },
    'Mi refrigeradora no enfría correctamente',
  );
  assert.match(text, /RT38K5930S8/);
  assert.match(text, /1\./);
  assert.doesNotMatch(text, /GPT|OpenAI|Gemini|API/);
});
