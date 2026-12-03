import { createContext, useContext, useState } from 'react';

const HistoryContext = createContext(null);

const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function formatDate(date) {
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

const seed = [
  {
    id: 'seed-1',
    product: 'Refrigeradoras',
    brand: 'Samsung',
    model: 'RT38K5930S8',
    problem: 'No enfría correctamente',
    date: '28 nov 2026',
  },
];

export function HistoryProvider({ children }) {
  const [items, setItems] = useState(seed);

  function addItem(values) {
    const item = { id: `${Date.now()}`, ...values, date: formatDate(new Date()) };
    setItems((prev) => [item, ...prev]);
  }

  function updateItem(id, values) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...values } : item)));
  }

  function deleteItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <HistoryContext.Provider value={{ items, addItem, updateItem, deleteItem }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const value = useContext(HistoryContext);
  if (!value) throw new Error('useHistory fuera de HistoryProvider');
  return value;
}
