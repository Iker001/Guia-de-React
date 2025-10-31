import { useState } from "react";

const EntradaTiempoReal = () => {
  const [texto, setTexto] = useState("");

  return (
    <div>
        <h2>Ejercicio 4</h2>
      <input
        type="text"
        placeholder="Escribe..."
        onChange={(e) => setTexto(e.target.value)}
      />
      <p>Texto ingresado: {texto}</p>
    </div>
  );
};

export default EntradaTiempoReal;
