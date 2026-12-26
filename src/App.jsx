import { useState } from 'react';
import Grid from './components/Grid';
import { cards } from './data/data';

export default function App() {
  const [openedItems, setOpenedItems] = useState([]);
  const [movesCount, setMovesCount] = useState(0);
  const finishedItems = ['5'];

  //кнопка для закриття всіх карток
  const handleReset = () => {
    setOpenedItems([]);
  };


  // Обробляє натискання на картку та рахує ходи
  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    switch (openedItems.length) {
      case 0:
        setOpenedItems([id]);
        break;
      case 1:
        setOpenedItems((items) => [...items, id]);
        setMovesCount((count) => count + 1);
        break;
      default:
        setOpenedItems([]);
    }
  };

  return (
    <section className="game">
      <h1 className="game-title">Memory</h1>
      <p className="stats">
        Ходів: <b>{movesCount}</b>
      </p>
      <button className="reset-button" type="button" onClick={handleReset}>
        Закрити всі картки
      </button>
      <Grid
        cards={cards} 
        openedItems={openedItems}
        finishedItems={finishedItems}
        onCardClick={handleCardClick}
      />
    </section>
  );
}