// exibe o resultado da conversão de moedas
// só mostra algo quando um valor convertido for válido
export default function ResultBox({ amount, from, to, result }) {
  return (
    <div className="result-box">
      {result > 0 && (
        <p>
          {amount} {from} = <strong>{result}</strong> {to}
        </p>
      )}
    </div>
  );
}
