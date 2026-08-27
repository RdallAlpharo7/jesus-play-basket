import type { BasketSession } from "../types/BasketSession.ts";
import type { Team } from "../types/Team";

import { playerProfiles } from "../data/playerProfiles";
import { calculateOverall } from "./playerEvaluator";

function getPlayerValue(name: string): number {
  const profile = playerProfiles.find(
    p => p.name.toUpperCase() === name.toUpperCase()
  );

  if (!profile) return 0;
  return (
    calculateOverall(profile) * 100 + profile.height + profile.weight / 10
  );
}

export function generateBasketSession(
  players: string[]
): BasketSession {

  const orderedPlayers = [...players].sort(
    (a, b) => getPlayerValue(b) - getPlayerValue(a)
  );

  const completeTeams = Math.floor(
    orderedPlayers.length / 4
  );

  const teams: Team[] = [];

  for (let i = 0; i < completeTeams; i++) {

    teams.push({
      id: String.fromCharCode(65 + i),
      players: [],
      wins: 0,
      losses: 0,
    });

  }

  const waitingPlayers: string[] = [];

  let index = 0;

  orderedPlayers.forEach(player => {

    if (teams.length === 0) {

      waitingPlayers.push(player);

      return;

    }

    while (
      index < teams.length &&
      teams[index].players.length >= 4
    ) {
      index++;
    }

    if (index >= teams.length) {

      waitingPlayers.push(player);

      return;

    }

    teams[index].players.push(player);

  });

  return {

    teams,

    waitingPlayers,

  };

}