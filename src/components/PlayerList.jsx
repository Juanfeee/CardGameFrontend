import React from "react";

export default function PlayerList({ players = [], stacks = {} }) {
  if (!players || !Array.isArray(players)) {
    return (
      <div className="text-center text-gray-400 italic">
        Cargando jugadores...
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {players.length === 0 ? (
        <div className="text-center text-gray-400 italic py-4">
          No hay jugadores en la sala
        </div>
      ) : (
        players.map((player, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-gray-800/60 p-3 rounded-lg border border-gray-700 hover:bg-gray-800/80 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${stacks[player] > 0 ? "bg-green-400" : "bg-red-400"}`}></div>
              <span className="text-gray-200 font-medium">{player}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 font-bold text-lg">
                {stacks[player] || 0}
              </span>
              <span className="text-gray-400 text-sm">cartas</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}