type PlayerDatabaseProps = {
  players: string[];
  name: string;
  setName: (value: string) => void;
  addPlayer: () => void;
};

function PlayerDatabase({
  players,
  name,
  setName,
  addPlayer,
}: PlayerDatabaseProps) {
  return (
    <>
      <h2>🏀 Base de Datos</h2>

      <p
        style={{
          color: "#777",
          marginTop: "-10px",
          marginBottom: "20px",
        }}
      >
        {players.length} jugadores registrados
      </p>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del jugador"
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "220px",
        }}
      />

      <button
        onClick={addPlayer}
        style={{
          marginLeft: "10px",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        ➕ Agregar
      </button>

      <hr style={{ margin: "25px 0" }} />

      {players.length === 0 ? (
        <p>No hay jugadores registrados.</p>
      ) : (
        players.map((player, index) => (
          <div
            key={index}
            style={{
              background: "#ffffff",
              border: "1px solid #d9d9d9",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "15px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                margin: 0,
                marginBottom: "8px",
              }}
            >
              🏀 {player}
            </h3>

            <div
              style={{
                color: "#666",
                fontSize: "14px",
              }}
            >
              Perfil pendiente
            </div>

            <button
              style={{
                marginTop: "12px",
                padding: "8px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ✏ Editar
            </button>
          </div>
        ))
      )}
    </>
  );
}

export default PlayerDatabase;