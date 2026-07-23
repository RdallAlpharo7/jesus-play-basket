import { useState, useEffect } from "react";
import type { Team } from "./types/Team";

import ImportBox from "./components/ImportBox";
import TodayPlayers from "./components/TodayPlayers";
import PlayerDatabase from "./components/PlayerDatabase";
import SessionManager from "./components/SessionManager";

import { generateSmartTeams } from "./services/smartTeamGenerator.ts";
import {
  getWinnerTeam,
  getLoserTeams,
} from "./services/gameManager";

function App() {
  // Base permanente de jugadores
  const [players, setPlayers] = useState<string[]>(() => {
    const saved = localStorage.getItem("players");
    return saved ? JSON.parse(saved) : [];
  });

  // Jugadores asistentes del día
  const [todayPlayers, setTodayPlayers] = useState<string[]>([]);

  // Equipos
  const [teams, setTeams] = useState<Team[]>([]);

  // Último resultado
  const [winnerTeam, setWinnerTeam] = useState<Team | null>(null);
  const [loserTeams, setLoserTeams] = useState<Team[]>([]);

  // Campo agregar jugador
  const [name, setName] = useState("");

  // Texto WhatsApp
  const [whatsAppText, setWhatsAppText] = useState("");

  // Guardar jugadores
  useEffect(() => {
    localStorage.setItem("players", JSON.stringify(players));
  }, [players]);

  // Agregar jugador
  function addPlayer() {
    if (!name.trim()) return;

    if (!players.includes(name.trim())) {
      setPlayers([...players, name.trim()]);
    }

    setName("");
  }

  // Importar lista
  function importWhatsAppList() {
    if (!whatsAppText.trim()) {
      alert("Primero pega una lista.");
      return;
    }

    const importedPlayers = whatsAppText
      .split("\n")
      .map((line) =>
        line
          .replace(/^\d+\s*-\s*/, "")
          .replace(/[✅💵💸💷💲]/g, "")
          .trim()
      )
      .filter((player) => player.length > 0);

    const updatedPlayers = [...players];

    importedPlayers.forEach((player) => {
      if (!updatedPlayers.includes(player)) {
        updatedPlayers.push(player);
      }
    });

    setPlayers(updatedPlayers);
    setTodayPlayers(importedPlayers);

    alert(`${importedPlayers.length} jugadores importados correctamente.`);
  }

  // Generar equipos
  function handleGenerateTeams() {
    if (todayPlayers.length < 4) {
      alert("Se necesitan al menos 4 jugadores.");
      return;
    }

  const generated = generateSmartTeams(todayPlayers);

setTeams(generated);

    setTeams(generated);

    setWinnerTeam(null);
    setLoserTeams([]);
  }

  // Registrar ganador
  function handleWinnerSelected(winnerIndex: number) {
    const winner = getWinnerTeam(teams, winnerIndex);
    const losers = getLoserTeams(teams, winnerIndex);

    setWinnerTeam(winner);
    setLoserTeams(losers);
  }

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >
      <h1>🏀 Jesus Play Basket</h1>

      <ImportBox
        whatsAppText={whatsAppText}
        setWhatsAppText={setWhatsAppText}
        importWhatsAppList={importWhatsAppList}
      />

      <hr style={{ margin: "30px 0" }} />

      <TodayPlayers players={todayPlayers} />

      <br />

      <button
        onClick={handleGenerateTeams}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        🏀 GENERAR EQUIPOS
      </button>

      <SessionManager
        teams={teams}
        onWinnerSelected={handleWinnerSelected}
      />

      {winnerTeam && (
        <>
          <hr style={{ margin: "30px 0" }} />

          <h2>🏆 Último Resultado</h2>

          <h3>Equipo Ganador ({winnerTeam.id})</h3>

          {winnerTeam.players.map((player) => (
            <div key={player}>🏀 {player}</div>
          ))}

          <br />

          <h3>Equipos Restantes</h3>

          {loserTeams.map((team) => (
            <div
              key={team.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "15px",
              }}
            >
              <strong>Equipo {team.id}</strong>

              {team.players.map((player) => (
                <div key={player}>• {player}</div>
              ))}
            </div>
          ))}
        </>
      )}

      <hr style={{ margin: "30px 0" }} />

      <PlayerDatabase
        players={players}
        name={name}
        setName={setName}
        addPlayer={addPlayer}
      />
    </div>
  );
}

export default App;