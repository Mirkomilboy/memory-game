import Card from "./components/Card"
import GameHeader from "./components/GameHeader"
import WinMessage from "./components/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";

const cardValues = [
  "🍅",
  "🥑",
  "🥥",
  "🍓",
  "🍉",
  "🍌",
  "🥝",
  "🍏",
  "🍅",
  "🥑",
  "🥥",
  "🍓",
  "🍉",
  "🍌",
  "🥝",
  "🍏",
]

function App() {
  const {
    cards,
    scores,
    moves,
    initializeGame,
    handleCardClick,
    isGameCompelete,
  } = useGameLogic(cardValues)

  return (
    <div className="app">
      <GameHeader score={scores} moves={moves} onReset={initializeGame} />

      {isGameCompelete && <WinMessage moves={moves} />}

      <div className="cards-grid">
        {cards.map((card, index) => (
          <Card key={index} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}

export default App
