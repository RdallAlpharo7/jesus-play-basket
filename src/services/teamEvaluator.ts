import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";
import { teamRules } from "../data/teamRules";
import { evaluatePositions } from "./positionEvaluator";
import { calculateOverall } from "./playerEvaluator";

function getProfile(name: string) {
  return playerProfiles.find(
    (p) => p.name.toUpperCase() === name.toUpperCase()
  );
}

function getOverall(name: string): number {
  const profile = getProfile(name);

  if (!profile) {
    return 2;
  }

  return calculateOverall(profile);
}

function calculatePenalty(team: Team): number {
  let penalty = 0;

  // =====================================
  // REGLAS DE PAREJAS PROHIBIDAS
  // =====================================

  teamRules.forbiddenGroups.forEach(([player1, player2]) => {
    const hasPlayer1 = team.players.some(
      (p) => p.toUpperCase() === player1.toUpperCase()
    );

    const hasPlayer2 = team.players.some(
      (p) => p.toUpperCase() === player2.toUpperCase()
    );

    if (hasPlayer1 && hasPlayer2) {
      penalty += 500;
    }
  });

  return penalty;
}

export function evaluateTeams(teams: Team[]) {
  const scores = teams.map((team) => {
    // =====================================
    // VALOR DE LOS JUGADORES
    // =====================================

    const totalPlayerValue = team.players.reduce(
      (sum, player) => {
        return sum + getOverall(player);
      },
      0
    );

    // =====================================
    // EVALUACIÓN DE POSICIONES
    // =====================================

    const positionScore = evaluatePositions(team);

    // =====================================
    // SCORE TOTAL
    // =====================================

    const total =
      totalPlayerValue + positionScore;

    // =====================================
    // PENALIZACIONES
    // =====================================

    const penalty =
      calculatePenalty(team);

    return {
      id: team.id,
      score: total - penalty,
    };
  });

  // =====================================
  // BALANCE
  // =====================================

  const values =
    scores.map((s) => s.score);

  const highest =
    Math.max(...values);

  const lowest =
    Math.min(...values);

  const difference =
    highest - lowest;

  const balance =
    Math.max(
      100 - difference * 10,
      0
    );

  return {
    scores,
    highest,
    lowest,
    difference,
    balance,
  };
}