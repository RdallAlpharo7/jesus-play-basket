import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";
import { forbiddenPairs } from "../data/teamRules";
import { evaluatePositions } from "./positionEvaluator";

function getProfile(name: string) {
  return playerProfiles.find(
    (p) => p.name.toUpperCase() === name.toUpperCase()
  );
}

function getOverall(name: string): number {
  return getProfile(name)?.overall ?? 2;
}

function calculatePenalty(team: Team): number {
  let penalty = 0;

  // Regla: parejas prohibidas
  forbiddenPairs.forEach(([player1, player2]) => {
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
    const totalPlayerValue = team.players.reduce((sum, player) => {
  return sum + getOverall(player);
}, 0);

const positionScore =
  evaluatePositions(team);

const total =
  totalPlayerValue + positionScore;

    const penalty = calculatePenalty(team);

    return {
      id: team.id,
      score: total - penalty,
    };
  });

  const values = scores.map((s) => s.score);

  const highest = Math.max(...values);
  const lowest = Math.min(...values);

  const difference = highest - lowest;

  const balance = Math.max(100 - difference * 10, 0);

  return {
    scores,
    highest,
    lowest,
    difference,
    balance,
  };
}