import React, { useState } from "react";

export default function Lobby({ onCreate, onJoin }) {
  const [host, setHost] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="w-full flex justify-center items-center">
      <div className="bg-gray-900/80 border border-gray-700 rounded-2xl p-8 w-full max-w-md text-center shadow-2xl backdrop-blur-lg">
        <h1 className="text-3xl font-bold mb-6 text-yellow-400 drop-shadow-lg">
          ⚔️ Batalla de Dioses ⚡
        </h1>

        <div className="space-y-8">
          {/* Crear partida */}
          <div className="bg-gray-800/70 p-5 rounded-xl border border-gray-700 shadow-inner">
            <h3 className="text-lg font-semibold mb-3 text-indigo-300">
              🏗️ Crear partida
            </h3>
            <input
              value={host}
              onChange={(e) => setHost(e.target.value)}
              placeholder="Tu nombre (host)"
              className="w-full p-3 rounded-lg bg-gray-700/60 border border-gray-600 placeholder-gray-400 text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-3"
            />
            <button
              onClick={() => onCreate(host)}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold py-2 rounded-lg transition-all duration-300 shadow-md"
            >
              🚀 Crear
            </button>
          </div>

          {/* Unirse a partida */}
          <div className="bg-gray-800/70 p-5 rounded-xl border border-gray-700 shadow-inner">
            <h3 className="text-lg font-semibold mb-3 text-green-300">
              🎮 Unirse a partida
            </h3>
            <input
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              placeholder="Código de sala"
              className="w-full p-3 rounded-lg bg-gray-700/60 border border-gray-600 placeholder-gray-400 text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400 mb-3"
            />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full p-3 rounded-lg bg-gray-700/60 border border-gray-600 placeholder-gray-400 text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400 mb-3"
            />
            <button
              onClick={() => onJoin(roomCode, name)}
              className="w-full bg-green-400 hover:bg-green-300 text-gray-900 font-semibold py-2 rounded-lg transition-all duration-300 shadow-md"
            >
              🔗 Unirse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}