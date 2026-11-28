function examples(brand, codes) {
  return codes.map((code) => ({
    id: `${brand}-${code}`,
    code,
    name: `${brand} ${code}`,
  }));
}

// shortcut: named examples only for refrigeradoras; other pairs use generated codes, replace when a real catalog exists.
const namedModels = {
  'fridge|samsung': [
    ['RT38K5930S8', 'Samsung RT38K5930S8'],
    ['RT35K5932S8', 'Samsung RT35K5932S8'],
    ['RT29K5030S8', 'Samsung RT29K5030S8'],
    ['RB34A7B5E22', 'Samsung Bespoke RB34A7B5E22'],
    ['RF28R7351SR', 'Samsung French Door RF28R7351SR'],
    ['RT29K571JS8', 'Samsung RT29K571JS8'],
    ['RT35K5530S8', 'Samsung RT35K5530S8'],
  ].map(([code, name]) => ({ id: code, code, name })),
  'fridge|lg': examples('LG', ['GB37WGT', 'LS51BPP', 'GT44SGP']),
  'fridge|mabe': examples('Mabe', ['RMA250FYC', 'RMS400IBB', 'RMP400FYM']),
  'fridge|whirlpool': examples('Whirlpool', ['WRW45AK', 'WRM42BK', 'WRF560SE']),
  'fridge|hisense': examples('Hisense', ['RT64K5', 'RS56WC', 'RT32K5']),
  'fridge|indurama': examples('Indurama', ['RI-580', 'RI-395', 'RI-490']),
};

export function getModels(product, brand) {
  const named = namedModels[`${product.id}|${brand.id}`];
  if (named) return named;
  const codePrefix = product.id.slice(0, 3).toUpperCase();
  return [1, 2, 3].map((n) => {
    const code = `${codePrefix}-${n}10`;
    return {
      id: `${product.id}-${brand.id}-${n}`,
      code,
      name: `${brand.name} ${code}`,
    };
  });
}
