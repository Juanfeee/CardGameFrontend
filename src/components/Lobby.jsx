import React, { useState } from "react";

export default function Lobby({ onCreate, onJoin }) {
  const [host, setHost] = useState("Host");
  const [roomCode, setRoomCode] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="lobby">
      <div>
        <h3>Crear partida</h3>
        <input value={host} onChange={e=>setHost(e.target.value)} placeholder="Tu nombre (host)" />
        <button onClick={()=>onCreate(host)}>Crear</button>
      </div>

      <div style={{marginTop:20}}>
        <h3>Unirse a partida</h3>
        <input value={roomCode} onChange={e=>setRoomCode(e.target.value)} placeholder="Código de sala" />
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" />
        <button onClick={()=>onJoin(roomCode, name)}>Unirse</button>
      </div>
    </div>
  );
}
