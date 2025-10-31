type SaludoProps = {
  name: string;
};

const Saludo = ({ name }: SaludoProps) => {
  return <h2>Hola, {name}</h2>;
};

export default Saludo;
