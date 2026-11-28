const brands = {
  samsung: { id: 'samsung', name: 'Samsung', mark: 'SAMSUNG', color: '#1428A0' },
  lg: { id: 'lg', name: 'LG', mark: 'LG', color: '#A50034' },
  mabe: { id: 'mabe', name: 'Mabe', mark: 'mabe', color: '#E30613' },
  whirlpool: { id: 'whirlpool', name: 'Whirlpool', mark: 'Whirlpool', color: '#F5A20A' },
  hisense: { id: 'hisense', name: 'Hisense', mark: 'Hisense', color: '#00A859' },
  indurama: { id: 'indurama', name: 'Indurama', mark: 'Indurama', color: '#003DA5' },
  sony: { id: 'sony', name: 'Sony', mark: 'SONY', color: '#111111' },
  hp: { id: 'hp', name: 'HP', mark: 'hp', color: '#0096D6' },
  lenovo: { id: 'lenovo', name: 'Lenovo', mark: 'Lenovo', color: '#E2231A' },
  dell: { id: 'dell', name: 'Dell', mark: 'DELL', color: '#007DB8' },
  asus: { id: 'asus', name: 'ASUS', mark: 'ASUS', color: '#00539B' },
  epson: { id: 'epson', name: 'Epson', mark: 'EPSON', color: '#003399' },
  canon: { id: 'canon', name: 'Canon', mark: 'Canon', color: '#BC0024' },
};

const byProduct = {
  washer: ['lg', 'samsung', 'mabe', 'whirlpool', 'indurama'],
  dryer: ['lg', 'samsung', 'whirlpool', 'mabe'],
  vacuum: ['lg', 'samsung', 'mabe'],
  fridge: ['samsung', 'lg', 'mabe', 'whirlpool', 'hisense', 'indurama'],
  stove: ['indurama', 'mabe', 'whirlpool', 'lg', 'samsung'],
  oven: ['indurama', 'mabe', 'whirlpool', 'lg'],
  microwave: ['samsung', 'lg', 'mabe', 'whirlpool'],
  airfryer: ['samsung', 'lg', 'mabe', 'whirlpool'],
  tv: ['samsung', 'lg', 'hisense', 'sony'],
  soundbar: ['samsung', 'lg', 'sony', 'hisense'],
  headphones: ['sony', 'samsung', 'lg'],
  laptop: ['hp', 'lenovo', 'dell', 'asus'],
  monitor: ['samsung', 'lg', 'dell', 'asus'],
  printer: ['hp', 'epson', 'canon'],
};

export function getBrands(productId) {
  return (byProduct[productId] ?? []).map((id) => brands[id]);
}
