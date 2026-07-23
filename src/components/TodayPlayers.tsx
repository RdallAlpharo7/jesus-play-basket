type TodayPlayersProps = {
  players: string[];
};

function TodayPlayers({ players }: TodayPlayersProps) {
  return (
    <>
      <h2>🏀 Asistentes de Hoy ({players.length})</h2>

      {players.length === 0 ? (
        <p>No hay asistentes importados.</p>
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

export default TodayPlayers;