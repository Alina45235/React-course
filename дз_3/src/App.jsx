import Card from "./components/Card";
import { cardsData } from "./components/cardsData";

function App() {
  return (
    <>
      <h1>Галерея карточек</h1>
      <hr />
      {cardsData.map(card => (
        <Card key={card.id} imageData={card.imageData} />
      ))}
      <hr />
    </>
  );
}

export default App;