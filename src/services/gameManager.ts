import type { Team } from "../types/Team";

export function getWinnerTeam(
  teams: Team[],
  winnerIndex: number
): Team {
  return teams[winnerIndex];
}

export function getLoserTeams(
  teams: Team[],
  winnerIndex: number
): Team[] {
  return teams.filter((_, index) => index !== winnerIndex);
}