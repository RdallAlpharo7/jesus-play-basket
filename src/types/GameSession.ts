import type { Team } from "./Team";

export interface GameSession {
  playersPresent: string[];
  waitingPlayers: string[];
  teams: Team[];

  winnerCourt: number[];
  challengerCourt: number[];

  manualTeams: Team[];
}