import type { Team } from "./Team";

export interface BasketSession {
  teams: Team[];
  waitingPlayers: string[];
}