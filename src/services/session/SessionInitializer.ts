import { createSession } from "./SessionManager";
import { generateSmartTeams } from "../smartTeamGenerator";
import { setGeneratedTeams } from "./SessionManager";

export function startSession(players: string[]) {

  const session = createSession(players);

  const teams = generateSmartTeams(players);

  return setGeneratedTeams(session, teams);

}