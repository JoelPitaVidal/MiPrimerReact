import { useState } from "react"
import Player from "./player.jsx"
import "./App.css"

function App() {
  const [lifePlayer1, setLifePlayer1] = useState(20)
  const [lifePlayer2, setLifePlayer2] = useState(20)

  function changeLife(setLife, amount) {
    setLife(prevLife => {
      const newLife = prevLife + amount
      return newLife < 0 ? 0 : newLife
    })
  }

  const gameOver = lifePlayer1 === 0 || lifePlayer2 === 0

  return (
    <div className="game">
      <div className="players">
        <Player
          name="Jugador 1"
          life={lifePlayer1}
          onChangeLife={(amount) => changeLife(setLifePlayer1, amount)}
          disabled={gameOver}
        />

        <Player
          name="Jugador 2"
          life={lifePlayer2}
          onChangeLife={(amount) => changeLife(setLifePlayer2, amount)}
          disabled={gameOver}
        />
      </div>

      {gameOver && (
        <div className="winner">
          🏆 Ganó {lifePlayer1 === 0 ? "Jugador 2" : "Jugador 1"}
        </div>
      )}
    </div>
  )
}

export default App
