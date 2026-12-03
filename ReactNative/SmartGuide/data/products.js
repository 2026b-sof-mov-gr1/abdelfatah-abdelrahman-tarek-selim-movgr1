export const products = [
  { id: 'washer', categoryId: 'laundry', name: 'Lavadoras', noun: 'lavadora', description: 'Carga frontal o superior', icon: 'washing-machine' },
  { id: 'dryer', categoryId: 'laundry', name: 'Secadoras', noun: 'secadora', description: 'Por calor o condensación', icon: 'tumble-dryer' },
  { id: 'vacuum', categoryId: 'laundry', name: 'Aspiradoras', noun: 'aspiradora', description: 'Pisos y tapices', icon: 'vacuum' },
  { id: 'fridge', categoryId: 'kitchen', name: 'Refrigeradoras', noun: 'refrigeradora', description: 'Nevera y congelador', icon: 'fridge-outline' },
  { id: 'stove', categoryId: 'kitchen', name: 'Cocinas', noun: 'cocina', description: 'Gas o eléctricas', icon: 'stove' },
  { id: 'oven', categoryId: 'kitchen', name: 'Hornos', noun: 'horno', description: 'Empotrables', icon: 'toaster-oven' },
  { id: 'microwave', categoryId: 'kitchen', name: 'Microondas', noun: 'microondas', description: 'Calentado rápido', icon: 'microwave' },
  { id: 'airfryer', categoryId: 'kitchen', name: 'Freidoras de aire', noun: 'freidora de aire', description: 'Cocción con aire caliente', icon: 'pot-steam' },
  { id: 'tv', categoryId: 'tv', name: 'Televisores', noun: 'televisor', description: 'Pantallas y Smart TV', icon: 'television' },
  { id: 'soundbar', categoryId: 'tv', name: 'Barras de sonido', noun: 'barra de sonido', description: 'Audio para el televisor', icon: 'soundbar' },
  { id: 'headphones', categoryId: 'tv', name: 'Audífonos', noun: 'audífonos', description: 'Audio personal', icon: 'headphones' },
  { id: 'laptop', categoryId: 'computers', name: 'Laptops', noun: 'laptop', description: 'Equipos portátiles', icon: 'laptop' },
  { id: 'monitor', categoryId: 'computers', name: 'Monitores', noun: 'monitor', description: 'Pantallas de escritorio', icon: 'monitor' },
  { id: 'printer', categoryId: 'computers', name: 'Impresoras', noun: 'impresora', description: 'Impresión y escaneo', icon: 'printer' },
];

export function getProducts(categoryId) {
  return products.filter((item) => item.categoryId === categoryId);
}
