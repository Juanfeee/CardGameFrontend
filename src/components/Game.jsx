import React from "react";
import PlayerList from "./PlayerList";

export default function Game({
  room = "",
  players = [],
  stacks = {},
  yourName = "",
  yourTopCard = null,
  currentTurn = "",
  onStart,
  onChooseAttr,
  gameStarted = false,
}) {
  const isYourTurn = currentTurn === yourName;

  // Atributos disponibles para elegir
  const availableAttributes = ["poder", "sabiduria", "velocidad", "influencia", "rareza"];

  return (
    <div className="w-full flex flex-col items-center text-gray-100">
      {/* Header */}
      <div className="w-full max-w-5xl flex flex-wrap justify-between items-center bg-gray-900/80 border border-gray-700 backdrop-blur-lg rounded-2xl shadow-lg p-4 mb-6">
        <div className="text-lg font-semibold text-yellow-400">
          🏰 Sala: <span className="text-gray-300">{room || "—"}</span>
        </div>
        <div className="text-lg font-semibold text-yellow-400">
          🔄 Turno:{" "}
          <span className={`${isYourTurn ? "text-green-400 font-bold" : "text-gray-300"}`}>
            {currentTurn || "—"}
          </span>
        </div>
        
        {/* Indicador de estado del turno */}
        {isYourTurn && (
          <div className="bg-yellow-600 text-white px-4 py-2 rounded-xl font-semibold">
            ⚡ ¡Tu turno! Elige una categoría
          </div>
        )}
        
        {!gameStarted && (
          <button onClick={onStart} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl font-semibold transition-all shadow-md">
            🚀 Iniciar juego
          </button>
        )}
      </div>

      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-6">
        {/* Player List */}
        <div className="lg:w-1/3 bg-gray-900/70 border border-gray-700 rounded-2xl shadow-md p-5 backdrop-blur-md">
          <h3 className="text-xl font-bold text-yellow-300 mb-3 text-center">⚔️ Jugadores</h3>
          <PlayerList players={players} stacks={stacks} />
        </div>

        {/* Board */}
        <div className="lg:w-2/3 bg-gray-900/70 border border-gray-700 rounded-2xl shadow-md p-6 flex flex-col items-center backdrop-blur-md">
          
          {/* Sección de Selección de Categoría */}
          <div className="w-full max-w-2xl mb-8">
            <h3 className="text-2xl font-bold text-indigo-300 mb-4 text-center">
              🎯 Elige Categoría para Combatir
            </h3>
            
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg">
              {/* Botones de categoría */}
              <div className="flex flex-wrap justify-center gap-3 mb-4">
                {availableAttributes.map((attr) => (
                  <button
                    key={attr}
                    onClick={() => onChooseAttr(attr)}
                    disabled={!isYourTurn}
                    className={`px-4 py-3 rounded-xl transition-all duration-200 shadow-md font-semibold text-lg min-w-[120px] ${
                      isYourTurn 
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white transform hover:scale-105" 
                        : "opacity-50 cursor-not-allowed bg-gray-700 text-gray-300"
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <span className="capitalize">{attr}</span>
                      <span className="text-xs mt-1 opacity-80">
                        {attr === 'poder' && '💪'}
                        {attr === 'sabiduria' && '🧠'} 
                        {attr === 'velocidad' && '⚡'}
                        {attr === 'influencia' && '👑'}
                        {attr === 'rareza' && '🌟'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Mensajes de estado */}
              {!isYourTurn && (
                <div className="mt-3 text-center text-gray-400 bg-gray-800/50 p-3 rounded-lg">
                  ⏳ Esperando a que <strong>{currentTurn}</strong> seleccione una categoría...
                </div>
              )}
              {isYourTurn && (
                <div className="mt-3 text-center text-green-400 font-semibold bg-green-900/20 p-3 rounded-lg border border-green-800">
                  ✅ Es tu turno. Selecciona una categoría para competir.
                </div>
              )}
            </div>
          </div>

          {/* Tu Carta Superior */}
          <div className="w-full max-w-md mb-8">
            <h3 className="text-xl font-semibold text-indigo-200 mb-4 text-center">
              🃏 Tu Carta Superior {stacks[yourName] && `(${stacks[yourName]} cartas)`}
            </h3>
            
            {yourTopCard ? (
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg text-center">
                <img 
                  src={yourTopCard.img} 
                  alt={yourTopCard.name} 
                  className="w-full h-48 object-cover rounded-lg mb-4 border border-gray-600"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200/1f2937/9ca3af?text=Carta+Mitológica';
                  }}
                />
                <h4 className="text-2xl font-bold text-yellow-300 mb-2">{yourTopCard.name}</h4>
                <p className="text-gray-400 text-sm mb-4">{yourTopCard.pantheon}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {yourTopCard.attrs && Object.entries(yourTopCard.attrs).map(([k, v]) => (
                    <div key={k} className="bg-gray-800/80 text-indigo-300 py-2 rounded-lg shadow-inner border border-gray-700 flex justify-between px-3">
                      <span className="capitalize font-medium">{k}</span>
                      <span className="font-bold text-yellow-300 text-lg">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-gray-500 text-center">
                  Código: {yourTopCard.code}
                </div>
              </div>
            ) : (
              <div className="text-gray-400 italic p-8 bg-gray-800/50 rounded-lg border border-gray-700 text-center">
                {gameStarted ? "No tienes cartas" : "Esperando inicio del juego..."}
              </div>
            )}
          </div>

          {/* Panel de Información del Juego */}
          <div className="w-full max-w-2xl text-left text-sm text-gray-300 bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h4 className="font-bold text-yellow-300 mb-3 text-center">📊 Estado del Juego</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Tu turno:</span> 
                <span className={isYourTurn ? "text-green-400 font-semibold" : "text-red-400"}>
                  {isYourTurn ? "✅ SÍ" : "❌ NO"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Tus cartas:</span> 
                <strong className="text-yellow-300">{stacks[yourName] || 0}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Jugadores activos:</span> 
                <strong>{players.length}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Turno actual:</span> 
                <strong>{currentTurn || "—"}</strong>
              </div>
              <div className="col-span-2 text-center text-xs text-gray-500 mt-2">
                ⏰ El juego termina automáticamente después de 30 minutos
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}