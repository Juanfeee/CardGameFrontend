import React from "react";
import PlayerList from "./PlayerList";

export default function Game({ room, players, stacks, yourName, yourCard, currentTurn, onStart, onChooseAttr, gameStarted }) {
  return (
    <div className="game">
      <div className="header">
        <div><strong>Sala:</strong> {room}</div>
        <div><strong>Turno:</strong> {currentTurn || "—"}</div>
        {!gameStarted && <button onClick={onStart}>Iniciar juego</button>}
      </div>

      <div className="main">
        <PlayerList players={players} stacks={stacks} />
        <div className="board">
          <h3>Tu carta superior</h3>
          {yourCard ? (
            <div className="card">
              <img src={yourCard.img} alt={yourCard.name} />
              <h4>{yourCard.name}</h4>
              <div className="attrs">
                {Object.entries(yourCard.attrs).map(([k,v]) => (
                  <div key={k} className="attr">{k}: {v}</div>
                ))}
              </div>
              <div className="controls">
                <div>Elige atributo para jugar:</div>
                {Object.keys(yourCard.attrs).map(a => (
                  <button key={a} onClick={()=>onChooseAttr(a)}>{a}</button>
                ))}
              </div>
            </div>
          ) : <div>No tienes cartas o espera turno.</div>}
        </div>
      </div>
    </div>
  );
}
