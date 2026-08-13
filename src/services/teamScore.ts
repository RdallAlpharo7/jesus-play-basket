import type { Team } from "../types/Team";
import { evaluateForbiddenGroups } from "./teamRuleEvaluator";
import { evaluatePositions } from "./positionEvaluator";

export function calculateTeamScore(team: Team): number {

  let score = 100;

  // Penalización por combinaciones prohibidas
  score -= evaluateForbiddenGroups(team);

  // Penalización por mala distribución de posiciones
  score -= (100 - evaluatePositions(team));

  return score;

}