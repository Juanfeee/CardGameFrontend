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
  const [yourCard, setYourCard] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("server_message", d => pushMsg(d.msg || JSON.stringify(d)));
    socket.on("joined_room", d => {
      pushMsg(`Unido a ${d.room} como ${d.name}`);
      setRoom(d.room);
    });
    socket.on("players_updated", d => {
      setPlayers(d.players || []);
    });
    socket.on("game_started", d => {
      pushMsg("Juego iniciado");
      setGameStarted(true);
    });
    socket.on("stacks_update", d => {
      setStacks(d.stacks || {});
    });
    socket.on("your_turn", d => {
      pushMsg(`Es tu turno, ${d.player}`);
      setCurrentTurn(d.player);
      setYourCard(d.card);
    });
    socket.on("turn_changed", d => {
      setCurrentTurn(d.turn_name);
      pushMsg(`Turno: ${d.turn_name}`);
    });
    socket.on("round_played", d => {
      pushMsg(`Ronda jugada — atributo: ${d.attr}. Cartas en mesa: ${d.pile_count}`);
      // puedes mostrar plays en UI si quieres
    });
    socket.on("round_winner", d => {
      pushMsg(`Ganador de la ronda: ${d.winner}`);
      setStacks(d.stacks || {});
    });
    socket.on("round_tie", d => {
      pushMsg(`Empate entre: ${d.winners.join(", ")}`);
    });
    socket.on("game_over", d => {
      if (d.tie) pushMsg(`Empate final entre: ${d.winner.join(", ")}`);
      else pushMsg(`Juego finalizado. Ganador: ${d.winner}`);
      setGameStarted(false);
    });
    socket.on("error", d => pushMsg(`Error: ${d.msg || JSON.stringify(d)}`));
    return () => {
      socket.off();
    };
  }, []);

  function pushMsg(m) {
    setMessages(prev => [...prev, `${new Date().toLocaleTimeString()} - ${m}`]);
  }

  async function crearPartida(hostName) {
    try {
      const res = await axios.post("http://localhost:5000/crear_partida", { host: hostName });
      const r = res.data.room;
      setRoom(r);
      pushMsg(`Partida creada: ${r}`);
      // auto-join the creator
      socket.emit("join_room", { room: r, name: hostName });
    } catch (err) {
      pushMsg("Error creando partida: " + (err.message || err));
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
    <div className="app">
      <h1>⚔️ Card Match Battle — Mythology Edition</h1>
      {!room && (
        <Lobby onCreate={crearPartida} onJoin={unirsePartida} />
      )}
      {room && (
        <Game
          room={room}
          players={players}
          stacks={stacks}
          yourName={name}
          yourCard={yourCard}
          currentTurn={currentTurn}
          onStart={empezar}
          onChooseAttr={elegirAtributo}
          gameStarted={gameStarted}
        />
      )}

      <div className="log">
        <h3>Log</h3>
        <div className="msgs">
          {messages.map((m,i)=> <div key={i}>{m}</div>)}
        </div>
      </div>
    </div>
  );
}
