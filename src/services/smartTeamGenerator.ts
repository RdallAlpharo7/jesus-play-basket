import type { Team } from "../types/Team";

import { generateTeams } from "./teamGenerator";
import { evaluateTeams } from "./teamEvaluator";
import { cannotPlayTogether } from "../data/teamRules.ts";
import { countGiants } from "./giantEvaluator";


// =====================================
// REGLAS DURAS DE COMPATIBILIDAD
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
// DISTRIBUCIÓN DE GIGANTES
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
// GENERADOR INTELIGENTE
// =====================================

export function generateSmartTeams(
  players: string[]
): Team[] {

  let bestTeams: Team[] = [];

  let bestBalance = -999999;

  let attempts = 0;


  for (let i = 0; i < 500; i++) {

    const generated = generateTeams(players);


    // Rechaza equipos que rompen reglas
    if (
      hasInvalidTeams(generated) ||
      hasTooManyGiants(generated)
    ) {
      continue;
    }


    attempts++;


    const evaluation = evaluateTeams(generated);


    if (evaluation.balance > bestBalance) {

      bestBalance = evaluation.balance;

      bestTeams = generated;

    }

  }



  // Seguridad por si no encuentra combinación válida
  if (bestTeams.length === 0) {

    console.log(
      "⚠️ No encontró combinación perfecta, usando generación normal"
    );

    return generateTeams(players);

  }


  console.log(
    "🏀 BEST BALANCE:",
    bestBalance
  );

  console.log(
    "Valid attempts:",
    attempts
  );


  return bestTeams;
}