// src/App.tsx
import Saludo from "./Ejecicios-react/Ejercicio1";
import ListaNombres from "./Ejecicios-react/Ejercicio2";
import FormularioBasico from "./Ejecicios-react/Ejercicio3";
import EntradaTiempoReal from "./Ejecicios-react/Ejercicio4";
import Calculadora from "./Ejecicios-react/Ejercicio5";

function App() {
  return (
    <div>
      <Saludo name="Iker" />

      <ListaNombres nombres={["Ana", "Luis", "Pedro", "Carla"]} />

      <FormularioBasico />

      <EntradaTiempoReal />

      <Calculadora />
    </div>
  );
}

export default App;
