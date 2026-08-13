import type { Team } from "../types/Team";
import { buildTacticalPools } from "./tacticalTeamBuilder";

export function buildTeamsV2(
  players: string[],
  teamCount: number
): Team[] {

  const tactical = buildTacticalPools(players);

  const teams: Team[] = [];

  for (let i = 0; i < teamCount; i++) {

    teams.push({

      id: String.fromCharCode(65 + i),

      players: [],

      wins: 0,

      losses: 0,

    });

  }

  addRoundRobin(tactical.creator, teams);

  addRoundRobin(tactical.power, teams);

  addRoundRobin(tactical.support, teams);

  addRoundRobin(tactical.specialist, teams);

  return teams;

}

function addRoundRobin(
  players: string[],
  teams: Team[]
){

  let index = 0;

  players.forEach(player => {

    if(!teams[index].players.includes(player))
      teams[index].players.push(player);

    index++;

    if(index>=teams.length)
      index=0;

  });

  

}

export function getTeamCount(
  players: string[],
  teamSize = 4
): number {

  return Math.floor(players.length / teamSize);

}