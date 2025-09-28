import { useMemo } from "react";

// hook customizado que usa useMemo para calcular a conversão de moedas
// resultado só é recalculado quando "amount", "from" ou "to" mudam
export function useCurrencyConverter(amount, from, to) {
  const rates = {
    USD: { BRL: 5.0, EUR: 0.9, GBP: 0.78 },
    BRL: { USD: 0.2, EUR: 0.18, GBP: 0.16 },
    EUR: { USD: 1.1, BRL: 5.5, GBP: 0.86 },
    GBP: { USD: 1.28, BRL: 6.2, EUR: 1.16 },
  };

  return useMemo(() => {
    if (!amount || !from || !to) return "";
    if (from === to) return amount;
    return (amount * (rates[from][to] || 1)).toFixed(2);
  }, [amount, from, to]);
}
