// formulário de entrada de valores e seleção de moedas
// usa "dispatch" para atualizar o estado controlado pelo useReducer
export default function CurrencyForm({ state, dispatch }) {
  return (
    <form className="form">
      <input
        type="number"
        value={state.amount}
        placeholder="Digite o valor"
        className="form-input"
        onChange={(e) =>
          dispatch({ type: "SET_AMOUNT", payload: e.target.value })
        }
      />

      <select
        value={state.from}
        onChange={(e) => dispatch({ type: "SET_FROM", payload: e.target.value })}
        className="form-select"
      >
        <option value="USD">Dólar</option>
        <option value="BRL">Real</option>
        <option value="EUR">Euro</option>
        <option value="GBP">Libra</option>
      </select>

      <select
        value={state.to}
        onChange={(e) => dispatch({ type: "SET_TO", payload: e.target.value })}
        className="form-select"
      >
        <option value="USD">Dólar</option>
        <option value="BRL">Real</option>
        <option value="EUR">Euro</option>
        <option value="GBP">Libra</option>
      </select>
    </form>
  );
}
