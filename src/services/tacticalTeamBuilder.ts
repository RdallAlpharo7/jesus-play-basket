import { tacticalProfiles } from "../data/tacticalProfiles";

export interface TacticalTeam {

  creator: string[];
  power: string[];
  support: string[];
  specialist: string[];

}

export function buildTacticalPools(players: string[]): TacticalTeam {

  const pools: TacticalTeam = {

    creator: [],
    power: [],
    support: [],
    specialist: [],

  };

  players.forEach(player => {

    const profile =
      tacticalProfiles[player.toUpperCase()];

    if (!profile) return;

    if (profile.creator >= 7)
      pools.creator.push(player);

    if (profile.power >= 7)
      pools.power.push(player);

    if (profile.support >= 7)
      pools.support.push(player);

    if (profile.specialist >= 7)
      pools.specialist.push(player);

  });

  return pools;

}