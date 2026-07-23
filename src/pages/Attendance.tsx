import { useState } from "react";

function Attendance() {
  const [players, setPlayers] = useState<string[]>([]);
  const [name, setName] = useState("");

  function addPlayer() {
    if (name.trim() === "") return;

    setPlayers([...players, name]);
    setName("");
  }

  return (
    <div
      style={{
        background: "#0B1220",
        minHeight: "100vh",
        color: "white",
        padding: 30,
        fontFamily: "Arial",
      }}
    >
      <h1>🏀 Jesus Play Basket</h1>

      <h2>Lista de Asistencia</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del jugador"
        style={{
          padding: 10,
          fontSize: 16,
          width: 250,
        }}
      />

      <button
        onClick={addPlayer}
        style={{
          marginLeft: 10,
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Agregar
      </button>

      <h3 style={{ marginTop: 30 }}>
        Jugadores ({players.length})
      </h3>

      {players.map((player, index) => (
        <div
          key={index}
          style={{
            marginTop: 8,
            padding: 10,
            background: "#1E293B",
            borderRadius: 8,
          }}
        >
          {player}
        </div>
      ))}

      <button
        style={{
          marginTop: 30,
          padding: "15px 40px",
          fontSize: 18,
        }}
      >
        Crear Equipos
      </button>
    </div>
  );
}

export default Attendance;