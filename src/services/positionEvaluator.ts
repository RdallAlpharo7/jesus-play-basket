import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

function getPrimaryPosition(playerName: string): string {

  const profile = playerProfiles.find(
    p => p.name.toUpperCase() === playerName.toUpperCase()
  );

  if (!profile) return "UNKNOWN";

  return profile.positions[0];

}

export function evaluatePositions(team: Team): number {

  const positions = team.players.map(player =>
    getPrimaryPosition(player)
  );

  let score = 100;

  const bases = positions.filter(
    p => p === "BASE"
  ).length;

  const escoltas = positions.filter(
    p => p === "ESCOLTA"
  ).length;

  const aleros = positions.filter(
    p => p === "ALERO"
  ).length;

  const alaPivots = positions.filter(
    p => p === "ALA PIVOT"
  ).length;

  const pivots = positions.filter(
    p => p === "PIVOT"
  ).length;

  //---------------------------------------
  // REGLAS
  //---------------------------------------

  if (bases === 0)
    score -= 20;

  if (bases >= 2)
    score -= 5;

  if (pivots >= 2)
    score -= 10;

  if (alaPivots >= 2)
    score -= 8;

  if (pivots + alaPivots >= 3)
    score -= 25;

  if (aleros === 0)
    score -= 10;

  if (escoltas === 0)
    score -= 8;

  //---------------------------------------

  return Math.max(score, 0);

}