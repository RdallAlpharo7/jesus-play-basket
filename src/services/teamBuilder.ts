import type { PlayerProfile } from "../types/PlayerProfile";
import type { Team } from "../types/Team";
import type { ClassifiedPlayers } from "./playerClassifier";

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

  let index = 0;

  players.forEach((player) => {

    // Buscar un equipo que todavía tenga espacio
    let attempts = 0;

    while (
      attempts < teams.length &&
      teams[index].players.length >= 4
    ) {

      index++;

      if (index >= teams.length) {
        index = 0;
      }

      attempts++;

    }

    // Si todos los equipos están llenos,
    // este jugador queda fuera del grupo inicial.
    if (
      teams.every(
        (team) => team.players.length >= 4
      )
    ) {
      return;
    }

    teams[index].players.push(player.name);

    index++;

    if (index >= teams.length) {
      index = 0;
    }

  });

}