import type { GameSession } from "../../types/GameSession";
import type { Team } from "../../types/Team";

export function createSession(
  players: string[]
): GameSession {

  return {
    playersPresent: players,
    waitingPlayers: [],
    teams: [],
    winnerCourt: [],
    challengerCourt: [],
    manualTeams: [],
  };

}

export function setGeneratedTeams(
  session: GameSession,
  teams: Team[]
): GameSession {

  session.teams = teams;

  return session;

}

export function addLatePlayer(
  session: GameSession,
  player: string
): GameSession {

  if (!session.waitingPlayers.includes(player)) {

    session.waitingPlayers.push(player);

  }

  return session;

}

export function createManualTeam(
  session: GameSession,
  team: Team
): GameSession {

  session.manualTeams.push(team);

  return session;

}