import { playerProfiles } from "../data/playerProfiles";

export function isGiant(playerName: string): boolean {
  const profile = playerProfiles.find(
    p => p.name.toUpperCase() === playerName.toUpperCase()
  );

  if (!profile) return false;

  return profile.height >= 190;
}

export function countGiants(players: string[]): number {
  return players.filter(player => isGiant(player)).length;
}