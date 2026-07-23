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
      <h2>👥 Base de Jugadores ({players.length})</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del jugador"
      />

      <button
        onClick={addPlayer}
        style={{ marginLeft: "10px" }}
      >
        Agregar
      </button>

      <br />
      <br />

      {players.length === 0 ? (
        <p>No hay jugadores registrados.</p>
      ) : (
        players.map((player, index) => (
          <div
            key={index}
            style={{
              padding: "8px",
              borderBottom: "1px solid #ddd",
            }}
          >
            🏀 {player}
          </div>
        ))
      )}
    </>
  );
}

export default PlayerDatabase;