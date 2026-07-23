import type { Team } from "../types/Team";

type SessionManagerProps = {
  teams: Team[];
  onWinnerSelected: (winnerIndex: number) => void;
};

function SessionManager({
  teams,
  onWinnerSelected,
}: SessionManagerProps) {
  if (teams.length === 0) {
    return null;
  }

  return (
    <>
      <hr style={{ margin: "30px 0" }} />

      <h2>🏀 Jornada Activa</h2>

      {teams.map((team, index) => (
        <div
          key={team.id}
          style={{
            border: "1px solid #666",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h3>🏀 Equipo {team.id}</h3>

          {team.players.map((player) => (
            <div key={player}>• {player}</div>
          ))}

          <br />

          <button onClick={() => onWinnerSelected(index)}>
            🏆 Ganó este equipo
          </button>
        </div>
      ))}
    </>
  );
}

export default SessionManager;