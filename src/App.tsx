import {
  useState,
  useEffect,
} from "react";

import type { Team } from "./types/Team";

import ImportBox from "./components/ImportBox";
import TodayPlayers from "./components/TodayPlayers";
import PlayerDatabase from "./components/PlayerDatabase";
import SessionManager from "./components/SessionManager";

import {
  generateSmartTeams,
} from "./services/smartTeamGenerator";

import {
  getWinnerTeam,
  getLoserTeams,
} from "./services/gameManager";

function App() {

  // =====================================
  // BASE PERMANENTE DE JUGADORES
  // =====================================

  const [
    players,
    setPlayers,
  ] = useState<string[]>(() => {

    const saved =
      localStorage.getItem(
        "players"
      );

    return saved
      ? JSON.parse(saved)
      : [];
  });

  // =====================================
  // JUGADORES ASISTENTES DEL DÍA
  // =====================================

  const [
    todayPlayers,
    setTodayPlayers,
  ] = useState<string[]>([]);

  // =====================================
  // EQUIPOS
  // =====================================

  const [
    teams,
    setTeams,
  ] = useState<Team[]>([]);

  // =====================================
  // JUGADORES QUE DEBEN ROTAR
  // =====================================
  //
  // Aquí guardamos quiénes quedaron
  // esperando en la generación anterior.
  //
  // En la siguiente generación tendrán
  // prioridad para entrar.
  // =====================================

  const [
    rotationPriorityPlayers,
    setRotationPriorityPlayers,
  ] = useState<string[]>([]);

  // =====================================
  // RESULTADO
  // =====================================

  const [
    winnerTeam,
    setWinnerTeam,
  ] = useState<Team | null>(
    null
  );

  const [
    loserTeams,
    setLoserTeams,
  ] = useState<Team[]>([]);

  // =====================================
  // AGREGAR JUGADOR
  // =====================================

  const [
    name,
    setName,
  ] = useState("");

  // =====================================
  // WHATSAPP
  // =====================================

  const [
    whatsAppText,
    setWhatsAppText,
  ] = useState("");

  // =====================================
  // GUARDAR BASE
  // =====================================

  useEffect(() => {

    localStorage.setItem(
      "players",
      JSON.stringify(players)
    );

  }, [players]);

  // =====================================
  // AGREGAR JUGADOR
  // =====================================

  function addPlayer() {

    const cleanName =
      name.trim();

    if (
      !cleanName
    ) {
      return;
    }

    if (
      !players.includes(
        cleanName
      )
    ) {

      setPlayers([
        ...players,
        cleanName,
      ]);

    }

    setName("");
  }

  // =====================================
  // IMPORTAR WHATSAPP
  // =====================================

  function importWhatsAppList() {

    if (
      !whatsAppText.trim()
    ) {

      alert(
        "Primero pega una lista."
      );

      return;
    }

    const importedPlayers =
      whatsAppText
        .split("\n")
        .map((line) =>
          line
            .replace(
              /^\d+\s*[-.)]\s*/,
              ""
            )
            .replace(
              /[✅💵💸💷💲🏀]/g,
              ""
            )
            .trim()
        )
        .filter(
          (player) =>
            player.length > 0
        );

    const updatedPlayers = [
      ...players,
    ];

    importedPlayers.forEach(
      (player) => {

        if (
          !updatedPlayers.includes(
            player
          )
        ) {

          updatedPlayers.push(
            player
          );

        }
      }
    );

    setPlayers(
      updatedPlayers
    );

    setTodayPlayers(
      importedPlayers
    );

    // =================================
    // NUEVA JORNADA
    // =================================

    setTeams([]);

    setWinnerTeam(null);

    setLoserTeams([]);

    // =================================
    // IMPORTANTE:
    // NUEVA LISTA = NUEVA ROTACIÓN
    // =================================

    setRotationPriorityPlayers(
      []
    );

    alert(
      `${importedPlayers.length} jugadores importados correctamente.`
    );
  }

  // =====================================
  // GENERAR EQUIPOS
  // =====================================

  function handleGenerateTeams() {

    if (
      todayPlayers.length < 4
    ) {

      alert(
        "Se necesitan al menos 4 jugadores."
      );

      return;
    }

    // =================================
    // GENERAR CON PRIORIDAD
    // =================================

    const generated =
      generateSmartTeams(
        todayPlayers,
        rotationPriorityPlayers
      );

    // =================================
    // GUARDAR EQUIPOS
    // =================================

    setTeams(
      generated
    );

    setWinnerTeam(
      null
    );

    setLoserTeams(
      []
    );

    // =================================
    // CALCULAR QUIÉNES QUEDARON
    // =================================

    const assignedPlayers =
      new Set(
        generated.flatMap(
          (team) =>
            team.players
        )
      );

    const newWaitingPlayers =
      todayPlayers.filter(
        (player) =>
          !assignedPlayers.has(
            player
          )
      );

    // =================================
    // ESTOS JUGADORES TENDRÁN
    // PRIORIDAD EN LA PRÓXIMA
    // GENERACIÓN
    // =================================

    setRotationPriorityPlayers(
      newWaitingPlayers
    );

    console.log(
      "🔄 PRÓXIMA ROTACIÓN:",
      newWaitingPlayers
    );
  }

  // =====================================
  // JUGADORES ASIGNADOS
  // =====================================

  const assignedPlayers =
    new Set(
      teams.flatMap(
        (team) =>
          team.players
      )
    );

  // =====================================
  // JUGADORES EN ESPERA
  // =====================================

  const waitingPlayers =
    todayPlayers.filter(
      (player) =>
        !assignedPlayers.has(
          player
        )
    );

  // =====================================
  // DEBUG
  // =====================================

  console.log(
    "========== JESUS PLAY BASKET =========="
  );

  console.log(
    "Asistentes:",
    todayPlayers
  );

  console.log(
    "Equipos:",
    teams
  );

  console.log(
    "Asignados:",
    Array.from(
      assignedPlayers
    )
  );

  console.log(
    "EN ESPERA:",
    waitingPlayers
  );

  console.log(
    "Cantidad en espera:",
    waitingPlayers.length
  );

  console.log(
    "PRIORIDAD PRÓXIMA GENERACIÓN:",
    rotationPriorityPlayers
  );

  // =====================================
  // GANADOR
  // =====================================

  function handleWinnerSelected(
    winnerIndex: number
  ) {

    const winner =
      getWinnerTeam(
        teams,
        winnerIndex
      );

    const losers =
      getLoserTeams(
        teams,
        winnerIndex
      );

    setWinnerTeam(
      winner
    );

    setLoserTeams(
      losers
    );
  }

  // =====================================
  // FRONT
  // =====================================

  return (

    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      <h1>
        🏀 Jesus Play Basket
      </h1>

      {/* =================================
          WHATSAPP
      ================================= */}

      <ImportBox
        whatsAppText={
          whatsAppText
        }
        setWhatsAppText={
          setWhatsAppText
        }
        importWhatsAppList={
          importWhatsAppList
        }
      />

      <hr
        style={{
          margin: "30px 0",
        }}
      />

      {/* =================================
          ASISTENTES
      ================================= */}

      <TodayPlayers
        players={
          todayPlayers
        }
      />

      <br />

      {/* =================================
          GENERAR EQUIPOS
      ================================= */}

      <button
        onClick={
          handleGenerateTeams
        }
        style={{
          padding:
            "15px 30px",
          fontSize:
            "18px",
          cursor:
            "pointer",
        }}
      >
        🏀 GENERAR EQUIPOS
      </button>

      {/* =================================
          JUGADORES EN ESPERA
      ================================= */}

      {teams.length > 0 && (

        <div
          style={{
            marginTop: "30px",
            marginBottom: "30px",
            padding: "20px",
            border:
              "3px solid orange",
            borderRadius:
              "10px",
            backgroundColor:
              "#2a220f",
          }}
        >

          <h2
            style={{
              marginTop: 0,
              color: "orange",
            }}
          >
            🪑 JUGADORES EN ESPERA (
            {
              waitingPlayers.length
            }
            )
          </h2>

          {waitingPlayers.length === 0 ? (

            <div
              style={{
                padding: "15px",
                backgroundColor:
                  "#17351f",
                borderRadius:
                  "6px",
              }}
            >
              ✅ No hay jugadores
              en espera.
            </div>

          ) : (

            <div>

              <p
                style={{
                  color:
                    "#ffffff",
                  fontWeight:
                    "bold",
                }}
              >
                Estos jugadores
                no fueron
                asignados a los
                equipos:
              </p>

              {
                waitingPlayers.map(
                  (
                    player,
                    index
                  ) => (

                    <div
                      key={`${player}-${index}`}
                      style={{
                        padding:
                          "12px",
                        marginBottom:
                          "8px",
                        backgroundColor:
                          "#3a2b10",
                        border:
                          "1px solid orange",
                        borderRadius:
                          "6px",
                        color:
                          "#ffffff",
                        fontSize:
                          "18px",
                        fontWeight:
                          "bold",
                      }}
                    >
                      🪑 {player}
                    </div>

                  )
                )
              }

            </div>

          )}

        </div>

      )}

      {/* =================================
          SESIÓN / EQUIPOS
      ================================= */}

      <SessionManager
        teams={
          teams
        }
        onWinnerSelected={
          handleWinnerSelected
        }
      />

      {/* =================================
          RESULTADO
      ================================= */}

      {winnerTeam && (

        <>

          <hr
            style={{
              margin:
                "30px 0",
            }}
          />

          <h2>
            🏆 Último Resultado
          </h2>

          <h3>
            Equipo Ganador (
            {
              winnerTeam.id
            }
            )
          </h3>

          {
            winnerTeam.players.map(
              (player) => (

                <div
                  key={player}
                >
                  🏀 {player}
                </div>

              )
            )
          }

          <br />

          <h3>
            Equipos Restantes
          </h3>

          {
            loserTeams.map(
              (team) => (

                <div
                  key={team.id}
                  style={{
                    border:
                      "1px solid #ccc",
                    borderRadius:
                      "8px",
                    padding:
                      "12px",
                    marginBottom:
                      "15px",
                  }}
                >

                  <strong>
                    Equipo {team.id}
                  </strong>

                  {
                    team.players.map(
                      (player) => (

                        <div
                          key={player}
                        >
                          • {player}
                        </div>

                      )
                    )
                  }

                </div>

              )
            )
          }

        </>

      )}

      {/* =================================
          BASE DE JUGADORES
      ================================= */}

      <hr
        style={{
          margin:
            "30px 0",
        }}
      />

      <PlayerDatabase
        players={
          players
        }
        name={
          name
        }
        setName={
          setName
        }
        addPlayer={
          addPlayer
        }
      />

    </div>
  );
}

export default App;