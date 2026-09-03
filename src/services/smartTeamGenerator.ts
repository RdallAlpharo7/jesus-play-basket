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
// CONFIGURACIÓN
// =====================================

const TEAM_SIZE = 4;
const MAX_ATTEMPTS = 200;

// =====================================
// MEZCLAR JUGADORES
// =====================================

function shufflePlayers(
  players: string[]
): string[] {

  const shuffled = [...players];

  for (
    let i = shuffled.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(
        Math.random() * (i + 1)
      );

    const temp =
      shuffled[i];

    shuffled[i] =
      shuffled[j];

    shuffled[j] =
      temp;
  }

  return shuffled;
}

// =====================================
// SELECCIONAR JUGADORES
// =====================================
//
// Los jugadores que estuvieron esperando
// en la generación anterior tienen PRIORIDAD.
// =====================================

function selectPlayersForTeams(
  players: string[],
  teamCount: number,
  priorityPlayers: string[]
): string[] {

  const playersNeeded =
    teamCount * TEAM_SIZE;

  // =====================================
  // SI CABEN TODOS
  // =====================================

  if (
    players.length <= playersNeeded
  ) {

    return [...players];

  }

  // =====================================
  // LIMPIAR PRIORIDADES
  // =====================================

  const validPriorityPlayers =
    priorityPlayers.filter(
      (player) =>
        players.includes(player)
    );

  // =====================================
  // JUGADORES QUE NO SON PRIORIDAD
  // =====================================

  const remainingPlayers =
    players.filter(
      (player) =>
        !validPriorityPlayers.includes(
          player
        )
    );

  // =====================================
  // MEZCLAR LOS RESTANTES
  // =====================================

  const shuffledRemaining =
    shufflePlayers(
      remainingPlayers
    );

  // =====================================
  // CUÁNTOS NECESITAMOS ADEMÁS
  // =====================================

  const remainingNeeded =
    Math.max(
      playersNeeded -
        validPriorityPlayers.length,
      0
    );

  // =====================================
  // SELECCIÓN FINAL
  // =====================================

  return [
    ...validPriorityPlayers,
    ...shuffledRemaining.slice(
      0,
      remainingNeeded
    ),
  ];
}

// =====================================
// REGLAS DURAS
// =====================================

function hasInvalidTeams(
  teams: Team[]
): boolean {

  for (
    const team of teams
  ) {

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

  for (
    const team of teams
  ) {

    const giants =
      countGiants(
        team.players
      );

    if (
      giants > 1
    ) {

      return true;

    }
  }

  return false;
}

// =====================================
// VALIDAR TAMAÑO
// =====================================

function hasInvalidTeamSizes(
  teams: Team[]
): boolean {

  return teams.some(
    (team) =>
      team.players.length !==
      TEAM_SIZE
  );
}

// =====================================
// SMART GENERATOR
// =====================================

export function generateSmartTeams(
  players: string[],
  priorityPlayers: string[] = []
): Team[] {

  const teamCount =
    Math.floor(
      players.length /
      TEAM_SIZE
    );

  // =====================================
  // MENOS DE 4 JUGADORES
  // =====================================

  if (
    teamCount < 1
  ) {

    return [];

  }

  // =====================================
  // VARIABLES
  // =====================================

  let bestTeams: Team[] = [];

  let bestBalance =
    -999999;

  let attempts = 0;

  // =====================================
  // DEBUG ROTACIÓN
  // =====================================

  console.log(
    "====================================="
  );

  console.log(
    "🏀 NUEVA GENERACIÓN"
  );

  console.log(
    "👥 Jugadores disponibles:",
    players.length
  );

  console.log(
    "🔄 Jugadores con prioridad:",
    priorityPlayers
  );

  console.log(
    "🏀 Jugadores necesarios:",
    teamCount * TEAM_SIZE
  );

  // =====================================
  // 200 COMBINACIONES
  // =====================================

  for (
    let i = 0;
    i < MAX_ATTEMPTS;
    i++
  ) {

    // ===================================
    // 1. SELECCIONAR JUGADORES
    // ===================================

    const selectedPlayers =
      selectPlayersForTeams(
        players,
        teamCount,
        priorityPlayers
      );

    // ===================================
    // 2. CLASIFICAR
    // ===================================

    const classified =
      classifyPlayers(
        selectedPlayers
      );

    // ===================================
    // 3. CONSTRUIR EQUIPOS
    // ===================================

    let generated =
      buildInitialTeams(
        classified,
        teamCount
      );

    // ===================================
    // 4. VALIDAR TAMAÑOS
    // ===================================

    if (
      hasInvalidTeamSizes(
        generated
      )
    ) {

      continue;

    }

    // ===================================
    // 5. BALANCEAR
    // ===================================

    generated =
      balanceTeams(
        generated
      );

    // ===================================
    // 6. VALIDAR TAMAÑOS
    // ===================================

    if (
      hasInvalidTeamSizes(
        generated
      )
    ) {

      continue;

    }

    // ===================================
    // 7. REGLAS DURAS
    // ===================================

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

    // ===================================
    // 8. CHEMISTRY
    // ===================================

    let discard =
      false;

    let avoidPenalty =
      0;

    for (
      const team of generated
    ) {

      if (
        hasNeverRule(team)
      ) {

        discard =
          true;

        break;

      }

      if (
        hasAvoidRule(team)
      ) {

        avoidPenalty += 5;

      }
    }

    if (
      discard
    ) {

      continue;

    }

    // ===================================
    // 9. EVALUAR
    // ===================================

    attempts++;

    const evaluation =
      evaluateTeams(
        generated
      );

    evaluation.balance -=
      avoidPenalty;

    // ===================================
    // 10. GUARDAR MEJOR
    // ===================================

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
        teamCount,
        priorityPlayers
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
  // DEBUG FINAL
  // =====================================

  const assignedPlayers =
    new Set(
      bestTeams.flatMap(
        (team) =>
          team.players
      )
    );

  const waitingPlayers =
    players.filter(
      (player) =>
        !assignedPlayers.has(
          player
        )
    );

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
    assignedPlayers.size
  );

  console.log(
    "🪑 Jugadores en espera:",
    waitingPlayers
  );

  console.log(
    "====================================="
  );

  return bestTeams;
}