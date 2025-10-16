import React, { useState, useEffect } from "react";
import axios from "axios";
import socket from "./socket";
import Lobby from "./components/Lobby";
import Game from "./components/Game";

export default function App() {
  const [room, setRoom] = useState(null);
  const [name, setName] = useState("");
  const [players, setPlayers] = useState([]);
  const [stacks, setStacks] = useState({});
  const [currentTurn, setCurrentTurn] = useState(null);
  const [yourTopCard, setYourTopCard] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("server_message", (d) => pushMsg(d.msg || JSON.stringify(d)));

    socket.on("joined_room", (d) => {
      pushMsg(`✅ Unido a sala ${d.room} como ${d.name}`);
      setRoom(d.room);
      setName(d.name);
    });

    socket.on("players_updated", (d) => setPlayers(d.players || []));

    socket.on("game_started", () => {
      pushMsg("⚔️ ¡El juego ha comenzado!");
      setGameStarted(true);
    });

    socket.on("stacks_update", (d) => setStacks(d.stacks || {}));

    socket.on("turn_changed", (d) => {
      setCurrentTurn(d.turn_name);
      pushMsg(`🔄 Turno de: ${d.turn_name}`);
    });

    socket.on("attribute_selected", (data) => {
      pushMsg(`🎯 ${data.player} eligió competir por: ${data.attr}`);
    });

    socket.on("round_played", (d) => {
      pushMsg(`🃏 Ronda jugada - Atributo: ${d.attr} - Cartas en mesa: ${d.pile_count}`);
    });

    socket.on("round_winner", (d) => {
      pushMsg(`🏆 ${d.winner} gana la ronda!`);
      setStacks(d.stacks || {});
    });

    socket.on("round_tie", (d) => {
      pushMsg(`🤝 Empate entre: ${d.winners.join(", ")}`);
    });

    socket.on("game_over", (d) => {
      if (d.tie) {
        pushMsg(`🎊 ¡Empate final entre: ${d.winner.join(", ")}!`);
      } else {
        pushMsg(`🎉 ¡${d.winner} gana el juego!`);
      }
      setGameStarted(false);
      setYourTopCard(null);
    });

    socket.on("error", (d) => pushMsg(`❌ Error: ${d.msg || JSON.stringify(d)}`));

    socket.on("your_top_card", (data) => {
      setYourTopCard(data.card);
    });

    return () => {
      const events = [
        "server_message", "joined_room", "players_updated", "game_started",
        "stacks_update", "turn_changed", "attribute_selected", "round_played",
        "round_winner", "round_tie", "game_over", "error", "your_top_card"
      ];
      events.forEach(event => socket.off(event));
    };
  }, []);

  function pushMsg(m) {
    setMessages((prev) => [
      ...prev,
      `${new Date().toLocaleTimeString()} - ${m}`,
    ]);
  }

  async function crearPartida(hostName) {
    try {
      const res = await axios.post("http://localhost:5000/crear_partida", {
        host: hostName,
      });
      const r = res.data.room;
      setRoom(r);
      setName(hostName);
      pushMsg(`🏗️ Partida creada: ${r}`);
      socket.emit("join_room", { room: r, name: hostName });
    } catch (err) {
      pushMsg("❌ Error creando partida: " + (err.message || err));
    }
  }

  function unirsePartida(roomCode, playerName) {
    setName(playerName);
    socket.emit("join_room", { room: roomCode, name: playerName });
  }

  function empezar() {
    if (!room) return;
    socket.emit("start_game", { room });
  }

  function elegirAtributo(attr) {
    if (!room) return;
    socket.emit("choose_attribute", { room, attr });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-yellow-400 text-center drop-shadow-lg">
          ⚔️ Card Match Battle — <span className="text-indigo-400">Mythology Edition</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Área principal del juego */}
          <div className="lg:col-span-2">
            {!room ? (
              <Lobby onCreate={crearPartida} onJoin={unirsePartida} />
            ) : (
              <Game
                room={room}
                players={players}
                stacks={stacks}
                yourName={name}
                yourTopCard={yourTopCard}
                currentTurn={currentTurn}
                onStart={empezar}
                onChooseAttr={elegirAtributo}
                gameStarted={gameStarted}
              />
            )}
          </div>

          {/* Registro de batalla */}
          <div className="bg-gray-900/80 rounded-2xl border border-gray-700 shadow-xl overflow-hidden">
            <div className="bg-gray-800/80 px-4 py-3 border-b border-gray-700">
              <h3 className="text-yellow-300 font-bold text-lg text-center">
                📜 Registro de Batalla
              </h3>
            </div>
            <div className="h-[600px] overflow-y-auto px-4 py-3 space-y-2 font-mono text-sm">
              {messages.length > 0 ? (
                messages.map((m, i) => (
                  <div key={i} className="p-2 rounded-md bg-gray-800/60">
                    {m}
                  </div>
                ))
              ) : (
                <p className="text-gray-400 italic text-center py-10">
                  No hay registros aún...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}