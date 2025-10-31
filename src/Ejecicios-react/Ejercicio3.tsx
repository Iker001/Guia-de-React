import { useState } from "react";

const FormularioBasico = () => {
  const [texto, setTexto] = useState("");

  const enviar = () => {
    alert("Has enviado: " + texto);
  };

  return (
    <div>
        <h2>Ejercicio 3</h2>
      <input
        type="text"
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo"
      />
      <button onClick={enviar}>Enviar</button>
    </div>
  );
};

export default FormularioBasico;
