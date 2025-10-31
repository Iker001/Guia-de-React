type ListaNombresProps = {
  nombres: string[];
};

const ListaNombres = ({ nombres }: ListaNombresProps) => {
  return (
    <ul>
        <h2>Ejercicio 2</h2>
      {nombres.map((nombre, index) => (
        <li key={index}>{nombre}</li>
      ))}
    </ul>
  );
};

export default ListaNombres;
