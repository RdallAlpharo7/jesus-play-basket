import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

function getProfile(name: string) {
  return playerProfiles.find(
    (p) => p.name.toUpperCase() === name.toUpperCase()
  );
}

export function countRole(
  team: Team,
  role: string
): number {
  let total = 0;

  for (const player of team.players) {
    const profile = getProfile(player);

    if (!profile) continue;

    if ("roles" in profile && profile.roles.includes(role as any)) {
      total++;
    }
  }

  return total;
}