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
// REGLAS DURAS
// =====================================

function hasInvalidTeams(teams: Team[]): boolean {

  for (const team of teams) {

    for (let i = 0; i < team.players.length; i++) {

      for (let j = i + 1; j < team.players.length; j++) {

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

function hasTooManyGiants(teams: Team[]): boolean {

  for (const team of teams) {

    const giants = countGiants(team.players);

    if (giants > 1) {
      return true;
    }

  }

  return false;

}

// =====================================
// SMART GENERATOR V5
// =====================================

export function generateSmartTeams(
  players: string[]
): Team[] {

  const teamCount = Math.floor(players.length / 4);

  let bestTeams: Team[] = [];

  let bestBalance = -999999;

  let attempts = 0;

  for (let i = 0; i < 200; i++) {

    //-----------------------------------
    // 1. Clasificar jugadores
    //-----------------------------------

    const classified =
      classifyPlayers(players);

    //-----------------------------------
    // 2. Construcción inteligente
    //-----------------------------------

    let generated =
      buildInitialTeams(
        classified,
        teamCount
      );

    //-----------------------------------
    // 3. Balancear
    //-----------------------------------

    generated =
      balanceTeams(generated);

    //-----------------------------------
    // 4. Reglas duras
    //-----------------------------------

    if (
      hasInvalidTeams(generated) ||
      hasTooManyGiants(generated)
    ) {
      continue;
    }

    //-----------------------------------
    // 5. Chemistry Rules
    //-----------------------------------

    let discard = false;

    let avoidPenalty = 0;

    for (const team of generated) {

      if (hasNeverRule(team)) {
        discard = true;
        break;
      }

      if (hasAvoidRule(team)) {
        avoidPenalty += 5;
      }

    }

    if (discard) {
      continue;
    }

    //-----------------------------------
    // 6. Evaluación
    //-----------------------------------

    attempts++;

    const evaluation =
      evaluateTeams(generated);

    evaluation.balance -= avoidPenalty;

    if (
      evaluation.balance >
      bestBalance
    ) {

      bestBalance =
        evaluation.balance;

      bestTeams =
        structuredClone(generated);

    }

  }

  //-----------------------------------
  // Fallback
  //-----------------------------------

  if (bestTeams.length === 0) {

    console.log(
      "⚠️ No encontró una combinación perfecta."
    );

    const classified =
      classifyPlayers(players);

    return balanceTeams(

      buildInitialTeams(
        classified,
        teamCount
      )

    );

  }

  console.log(
    "🏀 BEST BALANCE:",
    bestBalance
  );

  console.log(
    "✅ Intentos:",
    attempts
  );

  return bestTeams;

}