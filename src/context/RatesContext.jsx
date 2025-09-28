import { createContext } from "react";


// criação do contexto que será usado em toda a aplicação
export const RatesContext = createContext();

// taxas simuladas
export const rates = {
  USD: { BRL: 5.1, EUR: 0.93, GBP: 0.80 },
  BRL: { USD: 0.20, EUR: 0.18, GBP: 0.16 },
  EUR: { USD: 1.07, BRL: 5.5, GBP: 0.86 },
  GBP: { USD: 1.25, BRL: 6.4, EUR: 1.16 },
};


// componente Provider que vai envolver o app e disponibilizar as taxas de câmbio globalmente
export function RatesProvider({ children }) {
  return (
    <RatesContext.Provider value={rates}>{children}</RatesContext.Provider>
  );
}
