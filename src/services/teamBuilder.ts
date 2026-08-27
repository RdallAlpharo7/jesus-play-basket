import type { PlayerProfile } from "../types/PlayerProfile";
import type { Team } from "../types/Team";
import type { ClassifiedPlayers } from "./playerClassifier";

const TEAM_SIZE = 4;

export function buildInitialTeams(
  classified: ClassifiedPlayers,
  teamCount: number
): Team[] {

  const teams: Team[] = [];

  for (let i = 0; i < teamCount; i++) {
    teams.push({
      id: String.fromCharCode(65 + i),
      players: [],
      wins: 0,
      losses: 0,
    });
  }

  // Reparto inicial por posiciones
  addRoundRobin(classified.C, teams);
  addRoundRobin(classified.PG, teams);
  addRoundRobin(classified.PF, teams);
  addRoundRobin(classified.SG, teams);
  addRoundRobin(classified.SF, teams);

  return teams;
}

function addRoundRobin(
  players: PlayerProfile[],
  teams: Team[]
) {

  if (teams.length === 0) return;

  let index = 0;

  players.forEach((player) => {

    // Buscar el siguiente equipo que todavía tenga espacio
    let attempts = 0;

    while (
      attempts < teams.length &&
      teams[index].players.length >= TEAM_SIZE
    ) {
      index++;

      if (index >= teams.length) {
        index = 0;
      }

      attempts++;
    }

    // Todos los equipos están llenos.
    // Este jugador queda fuera para la lista de espera.
    if (attempts >= teams.length) {
      return;
    }

    teams[index].players.push(player.name);

    index++;

    if (index >= teams.length) {
      index = 0;
    }
  });
}