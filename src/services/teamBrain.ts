import type { Team } from "../types/Team";
import { basketIQ } from "../data/basketIQ";

export interface TeamAnalysis {

  creator: number;
  scorer: number;
  shooter: number;
  defender: number;
  rebounder: number;
  screener: number;
  rimProtector: number;
  cutter: number;
  hustle: number;
  clutch: number;
  spacing: number;

}

export function analyzeTeam(
  team: Team
): TeamAnalysis {

  const result: TeamAnalysis = {

    creator: 0,
    scorer: 0,
    shooter: 0,
    defender: 0,
    rebounder: 0,
    screener: 0,
    rimProtector: 0,
    cutter: 0,
    hustle: 0,
    clutch: 0,
    spacing: 0,

  };

  team.players.forEach(player => {

    const iq =
      basketIQ[player.toUpperCase()];

    if (!iq) return;

    result.creator += iq.creator;
    result.scorer += iq.scorer;
    result.shooter += iq.shooter;
    result.defender += iq.defender;
    result.rebounder += iq.rebounder;
    result.screener += iq.screener;
    result.rimProtector += iq.rimProtector;
    result.cutter += iq.cutter;
    result.hustle += iq.hustle;
    result.clutch += iq.clutch;
    result.spacing += iq.spacing;

  });

  return result;

}

export function compareTeams(
  teams: Team[]
) {

  return teams.map(team => ({

    id: team.id,

    analysis: analyzeTeam(team),

  }));

}