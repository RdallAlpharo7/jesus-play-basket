import type { Team } from "../types/Team";

import { classifyPlayers } from "./playerClassifier";
import { buildInitialTeams } from "./teamBuilder";
import { balanceTeams } from "./teamBalancer";
import { evaluateTeams } from "./teamEvaluator";

import { cannotPlayTogether } from "../data/teamRules";
import { countGiants } from "./giantEvaluator";

import {
  hasNeverRule,
  hasAvoidRule,
} from "./chemistryEvaluator";


// =====================================
// TAMAÑO DE EQUIPO
// =====================================

const TEAM_SIZE = 4;


// =====================================
// MEZCLAR JUGADORES
// =====================================

function shufflePlayers(players: string[]): string[] {

  const shuffled = [...players];

  for (let i = shuffled.length - 1; i > 0; i--) {

    const j =
      Math.floor(Math.random() * (i + 1));

    const temp = shuffled[i];

    shuffled[i] = shuffled[j];

    shuffled[j] = temp;
  }

  return shuffled;
}


// =====================================
// SELECCIONAR JUGADORES PARA ESTA JORNADA
// =====================================

function selectPlayersForTeams(
  players: string[],
  teamCount: number
): string[] {

  const playersNeeded =
    teamCount * TEAM_SIZE;

  // Si caben todos, usamos todos.
  if (players.length <= playersNeeded) {

    return [...players];

  }

  // Si sobran jugadores,
  // seleccionamos una combinación diferente
  // en cada intento.
  const shuffled =
    shufflePlayers(players);

  return shuffled.slice(
    0,
    playersNeeded
  );

}


// =====================================
// REGLAS DURAS
// =====================================

function hasInvalidTeams(
  teams: Team[]
): boolean {

  for (const team of teams) {

    for (
      let i = 0;
      i < team.players.length;
      i++
    ) {

      for (
        let j = i + 1;
        j < team.players.length;
        j++
      ) {

        if (
          cannotPlayTogether(
            team.players[i],
            team.players[j]
          )
        ) {

          return true;

        }

      }

    }

  }

  return false;

}


// =====================================
// GIGANTES
// =====================================

function hasTooManyGiants(
  teams: Team[]
): boolean {

  for (const team of teams) {

    const giants =
      countGiants(team.players);

    if (giants > 1) {

      return true;

    }

  }

  return false;

}


// =====================================
// VALIDAR TAMAÑO DE EQUIPOS
// =====================================

function hasInvalidTeamSizes(
  teams: Team[]
): boolean {

  return teams.some(
    (team) =>
      team.players.length !== TEAM_SIZE
  );

}


// =====================================
// SMART GENERATOR
// =====================================

export function generateSmartTeams(
  players: string[]
): Team[] {

  const teamCount =
    Math.floor(
      players.length / TEAM_SIZE
    );


  if (teamCount < 1) {

    return [];

  }


  let bestTeams: Team[] = [];

  let bestBalance = -999999;

  let attempts = 0;


  // =====================================
  // 200 COMBINACIONES
  // =====================================

  for (
    let i = 0;
    i < 200;
    i++
  ) {

    //-----------------------------------
    // 1. SELECCIONAR QUIÉNES JUEGAN
    //-----------------------------------

    const selectedPlayers =
      selectPlayersForTeams(
        players,
        teamCount
      );


    //-----------------------------------
    // 2. CLASIFICAR
    //-----------------------------------

    const classified =
      classifyPlayers(
        selectedPlayers
      );


    //-----------------------------------
    // 3. CONSTRUIR EQUIPOS
    //-----------------------------------

    let generated =
      buildInitialTeams(
        classified,
        teamCount
      );


    //-----------------------------------
    // 4. VALIDAR QUE SE LLENARON
    //-----------------------------------

    if (
      hasInvalidTeamSizes(
        generated
      )
    ) {

      continue;

    }


    //-----------------------------------
    // 5. BALANCEAR
    //-----------------------------------

    generated =
      balanceTeams(
        generated
      );


    //-----------------------------------
    // 6. VALIDAR TAMAÑOS DESPUÉS
    //-----------------------------------

    if (
      hasInvalidTeamSizes(
        generated
      )
    ) {

      continue;

    }


    //-----------------------------------
    // 7. REGLAS DURAS
    //-----------------------------------

    if (
      hasInvalidTeams(
        generated
      ) ||
      hasTooManyGiants(
        generated
      )
    ) {

      continue;

    }


    //-----------------------------------
    // 8. CHEMISTRY
    //-----------------------------------

    let discard = false;

    let avoidPenalty = 0;


    for (
      const team of generated
    ) {

      if (
        hasNeverRule(team)
      ) {

        discard = true;

        break;

      }


      if (
        hasAvoidRule(team)
      ) {

        avoidPenalty += 5;

      }

    }


    if (discard) {

      continue;

    }


    //-----------------------------------
    // 9. EVALUAR
    //-----------------------------------

    attempts++;


    const evaluation =
      evaluateTeams(
        generated
      );


    evaluation.balance -=
      avoidPenalty;


    //-----------------------------------
    // 10. GUARDAR MEJOR COMBINACIÓN
    //-----------------------------------

    if (
      evaluation.balance >
      bestBalance
    ) {

      bestBalance =
        evaluation.balance;

      bestTeams =
        structuredClone(
          generated
        );

    }

  }


  // =====================================
  // FALLBACK
  // =====================================

  if (
    bestTeams.length === 0
  ) {

    console.log(
      "⚠️ No encontró una combinación perfecta."
    );


    const selectedPlayers =
      selectPlayersForTeams(
        players,
        teamCount
      );


    const classified =
      classifyPlayers(
        selectedPlayers
      );


    return balanceTeams(

      buildInitialTeams(
        classified,
        teamCount
      )

    );

  }


  // =====================================
  // DEBUG
  // =====================================

  console.log(
    "🏀 BEST BALANCE:",
    bestBalance
  );


  console.log(
    "✅ Intentos válidos:",
    attempts
  );


  console.log(
    "👥 Jugadores disponibles:",
    players.length
  );


  console.log(
    "🏀 Jugadores utilizados:",
    teamCount * TEAM_SIZE
  );


  console.log(
    "🪑 Jugadores en espera:",
    players.length -
      teamCount * TEAM_SIZE
  );


  return bestTeams;

}