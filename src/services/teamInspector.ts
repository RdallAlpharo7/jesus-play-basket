import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

export function inspectTeam(team: Team) {

  let totalHeight = 0;
  let totalOverall = 0;

  const positions: string[] = [];

  team.players.forEach(name => {

    const player = playerProfiles.find(
      p => p.name === name
    );

    if (!player) return;

    totalHeight += player.height;

    totalOverall +=
      player.handling +
      player.shoot2 +
      player.shoot3 +
      player.defense +
      player.speed +
      player.playmaker;

    positions.push(player.primaryPosition);

  });

  return {

    averageHeight:
      Math.round(totalHeight / team.players.length),

    overall:
      Math.round(totalOverall / team.players.length),

    positions

  };

}