import type { PlayerProfile } from "../types/PlayerProfile";
import type { Team } from "../types/Team";
import type { ClassifiedPlayers } from "./playerClassifier";

const TEAM_SIZE = 4;

export function buildInitialTeams(
  classified: ClassifiedPlayers,
  teamCount: number
): Team[] {

  const teams: Team[] = [];

  // =====================================
  // CREAR EQUIPOS
  // =====================================

  for (let i = 0; i < teamCount; i++) {

    teams.push({
      id: String.fromCharCode(65 + i),
      players: [],
      wins: 0,
      losses: 0,
    });

  }

  // =====================================
  // REPARTO POR POSICIONES
  // =====================================

  addRoundRobin(classified.C, teams);

  addRoundRobin(classified.PG, teams);

  addRoundRobin(classified.PF, teams);

  addRoundRobin(classified.SG, teams);

  addRoundRobin(classified.SF, teams);

  // =====================================
  // JUGADORES SIN PERFIL
  // =====================================
  //
  // Estos jugadores antes desaparecían porque
  // playerClassifier hacía:
  //
  // if (!profile) return;
  //
  // Ahora llegan aquí y también participan
  // en la formación de equipos.
  //
  // =====================================

  addUnknownPlayers(
    classified.unclassified,
    teams
  );

  return teams;
}


// =====================================
// REPARTO ROUND ROBIN
// =====================================

function addRoundRobin(
  players: PlayerProfile[],
  teams: Team[]
) {

  if (teams.length === 0) {
    return;
  }

  let index = 0;

  players.forEach((player) => {

    // Buscar el siguiente equipo que tenga espacio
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

    // Todos los equipos están llenos
    if (
      teams.every(
        (team) =>
          team.players.length >= TEAM_SIZE
      )
    ) {
      return;
    }

    teams[index].players.push(
      player.name
    );

    index++;

    if (index >= teams.length) {
      index = 0;
    }

  });

}


// =====================================
// JUGADORES SIN PERFIL
// =====================================

function addUnknownPlayers(
  players: string[],
  teams: Team[]
) {

  if (teams.length === 0) {
    return;
  }

  let index = 0;

  players.forEach((player) => {

    // Buscar equipo con espacio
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

    // Si todos están llenos,
    // estos jugadores correctamente
    // quedan fuera como jugadores en espera.
    if (
      teams.every(
        (team) =>
          team.players.length >= TEAM_SIZE
      )
    ) {
      return;
    }

    // Evitar duplicados
    if (
      !teams[index].players.includes(player)
    ) {

      teams[index].players.push(player);

    }

    index++;

    if (index >= teams.length) {
      index = 0;
    }

  });

}