import type { Team } from "../types/Team.ts";

import { generateTeams } from "./teamGenerator.ts";
import { evaluateTeams } from "./teamEvaluator.ts";
import { cannotPlayTogether } from "../data/teamRules.ts";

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

export function generateSmartTeams(players: string[]): Team[] {
  let bestTeams: Team[] = [];

  let bestBalance = -999999;

  for (let i = 0; i < 500; i++) {
    const generated = generateTeams(players);

    // Si rompe una regla importante...
    if (hasInvalidTeams(generated)) {
      continue;
    }

    const evaluation = evaluateTeams(generated);

    if (evaluation.balance > bestBalance) {
      bestBalance = evaluation.balance;
      bestTeams = generated;
    }
  }

  // Si por alguna razón no encontró ninguno válido
  if (bestTeams.length === 0) {
    return generateTeams(players);
  }

  console.log("🏀 BEST BALANCE:", bestBalance);

  return bestTeams;
}