function Titulo() {
  let nombre = "Chanchito feliz";
  if (nombre != "") {
    return <h1>Hola {nombre}</h1>;
  }
  return <h1>Hola Mundo</h1>; //jsx -> react.create element
}

export default Titulo;
