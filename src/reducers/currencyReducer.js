// reducer responsável por gerenciar o estado global do conversor de moedas
// controla os valores digitados, moeda de origem e moeda de destino
export const initialState = {
  amount: "",
  from: "USD",
  to: "BRL",
};

export function currencyReducer(state, action) {
  switch (action.type) {
    case "SET_AMOUNT":
      return { ...state, amount: action.payload };
    case "SET_FROM":
      return { ...state, from: action.payload };
    case "SET_TO":
      return { ...state, to: action.payload };
    default:
      return state;
  }
}
