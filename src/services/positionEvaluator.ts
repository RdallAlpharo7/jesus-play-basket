import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

function getPrimaryPosition(playerName: string): string {

  const profile = playerProfiles.find(
    p => p.name.toUpperCase() === playerName.toUpperCase()
  );

  if (!profile) return "UNKNOWN";

  return profile.primaryPosition;

}

export function evaluatePositions(team: Team): number {

  const positions = team.players.map(player =>
    getPrimaryPosition(player)
  );

  let score = 100;

  const pgs = positions.filter(
    p => p === "PG"
  ).length;

  const sgs = positions.filter(
    p => p === "SG"
  ).length;

  const sfs = positions.filter(
    p => p === "SF"
  ).length;

  const pfs = positions.filter(
    p => p === "PF"
  ).length;

  const centers = positions.filter(
    p => p === "C"
  ).length;

  //---------------------------------------

  if (pgs === 0)
    score -= 20;

  if (pgs >= 2)
    score -= 5;

  if (centers >= 2)
    score -= 10;

  if (pfs >= 2)
    score -= 8;

  if (centers + pfs >= 3)
    score -= 25;

  if (sfs === 0)
    score -= 10;

  if (sgs === 0)
    score -= 8;

  //---------------------------------------

  return Math.max(score, 0);

}