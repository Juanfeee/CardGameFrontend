import React from "react";

export default function PlayerList({ players, stacks }) {
  return (
    <div className="players">
      <h3>Jugadores</h3>
      <ul>
        {players.map((p,i)=>(
          <li key={i}>
            {p} — {stacks && stacks[p] !== undefined ? `${stacks[p]} cartas` : '— cartas'}
          </li>
        ))}
      </ul>
    </div>
  );
}
