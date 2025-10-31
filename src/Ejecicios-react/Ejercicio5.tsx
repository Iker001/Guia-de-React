import { useState } from "react";

const Calculadora = () => {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [resultado, setResultado] = useState<number>(0);

  const sumar = () => {
    setResultado(num1 + num2);
  };

  const restar = () => {
    setResultado(num1 - num2);
  };

  return (
    <div>
      <h2>Calculadora</h2>

      <input
        type="number"
        placeholder="Número 1"
        onChange={(e) => setNum1(Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Número 2"
        onChange={(e) => setNum2(Number(e.target.value))}
      />

      <br /><br />

      <button onClick={sumar}>Sumar</button>
      <button onClick={restar}>Restar</button>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
};

export default Calculadora;

