import React, { createContext, useContext, useState } from 'react';

const FoodContext = createContext(null);

export function FoodProvider({ children }) {
  const [data, setData] = useState({}); // { '2026-01-19': [...] }

  const addEntry = (date, entry) => {
    setData(prev => ({
      ...prev,
      [date]: [...(prev[date] || []), entry],
    }));
  };

  const removeEntry = (date, id) => {
    setData(prev => ({
      ...prev,
      [date]: (prev[date] || []).filter(e => e.id !== id),
    }));
  };

  return (
    <FoodContext.Provider value={{ data, addEntry, removeEntry }}>
      {children}
    </FoodContext.Provider>
  );
}

export const useFood = () => useContext(FoodContext);
