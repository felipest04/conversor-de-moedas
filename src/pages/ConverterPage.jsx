import { useReducer, useRef } from "react";
import { currencyReducer, initialState } from "../reducers/currencyReducer";
import { useCurrencyConverter } from "../hooks/useCurrencyConverter";
import CurrencyForm from "../components/CurrencyForm";
import ResultBox from "../components/ResultBox";

// página principal do projeto
// aqui centralizamos o layout e usamos os hooks principais:
// useReducer: para gerenciar estado global das moedas
// useRef: para referenciar o input inicial
// useMemo (via hook customizado useCurrencyConverter): para calcular a conversão
export default function ConverterPage() {
  const [state, dispatch] = useReducer(currencyReducer, initialState);
  const inputRef = useRef(null);

  const result = useCurrencyConverter(state.amount, state.from, state.to);

  return (
    <div className="page-container">
      <div className="converter-card">
        <h1 className="title">💸Conversor de moedas💸</h1>

        <div ref={inputRef}>
          <CurrencyForm state={state} dispatch={dispatch} />
        </div>

        <ResultBox amount={state.amount} from={state.from} to={state.to} result={result} />

        {result && Number(result) > 1000 && (
          <p className="rich-message">Tá com a bagaça hein! 🤑💸</p>
        )}
      </div>
    </div>
  );
}
