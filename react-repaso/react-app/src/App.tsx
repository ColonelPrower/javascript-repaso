import Titulo from "./titulo";
import Card, { CardBody } from "./components/Card";
import List from "./components/List";

function App() {
  const lista = ["Goku", "Tanjiro", "Eren"];
  return (
    <>
      <Titulo />
      <br></br>
      <Card>
        <CardBody title="Hola Mundo" text="Este es un texto de la card" />
        <List data={lista} />
      </Card>
    </>
  );
}

export default App;
