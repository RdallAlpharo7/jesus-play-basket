import type { PlayerProfile } from "../types/PlayerProfile";

export function calculateOverall(player: PlayerProfile): number {
  return (
    player.handling * 0.20 +
    player.shoot2 * 0.20 +
    player.shoot3 * 0.15 +
    player.defense * 0.20 +
    player.speed * 0.10 +
    player.playmaker * 0.15
  );
}