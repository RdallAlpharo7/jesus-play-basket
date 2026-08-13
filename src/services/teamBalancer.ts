import type { Team } from "../types/Team";
import { calculateTeamScore } from "./teamScore";
import { analyzeTeam } from "./teamBrain";

function calculateGlobalScore(teams: Team[]): number {

  let score = 0;

  teams.forEach(team => {

    score += calculateTeamScore(team);

    const brain = analyzeTeam(team);

    // Premios tácticos
    score += brain.creator * 2;
    score += brain.shooter * 1.5;
    score += brain.defender * 1.5;
    score += brain.rebounder;
    score += brain.spacing;
    score += brain.hustle;

    // Penalizaciones
    if (brain.creator < 20)
      score -= 50;

    if (brain.shooter < 20)
      score -= 40;

    if (brain.rebounder < 20)
      score -= 30;

  });

  return score;

}

export function balanceTeams(
  teams: Team[]
): Team[] {

  let bestTeams = structuredClone(teams);

  let bestScore = calculateGlobalScore(bestTeams);

  for (let iteration = 0; iteration < 500; iteration++) {

    const candidate = structuredClone(bestTeams);

    const teamA =
      Math.floor(Math.random() * candidate.length);

    let teamB =
      Math.floor(Math.random() * candidate.length);

    while (teamB === teamA) {

      teamB =
        Math.floor(Math.random() * candidate.length);

    }

    if (
      candidate[teamA].players.length === 0 ||
      candidate[teamB].players.length === 0
    ) {
      continue;
    }

    const playerA =
      Math.floor(
        Math.random() *
        candidate[teamA].players.length
      );

    const playerB =
      Math.floor(
        Math.random() *
        candidate[teamB].players.length
      );

    const temp =
      candidate[teamA].players[playerA];

    candidate[teamA].players[playerA] =
      candidate[teamB].players[playerB];

    candidate[teamB].players[playerB] =
      temp;

    const score =
      calculateGlobalScore(candidate);

    if (score > bestScore) {

      bestScore = score;

      bestTeams = candidate;

    }

  }

  return bestTeams;

}