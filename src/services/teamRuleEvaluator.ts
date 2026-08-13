import type { Team } from "../types/Team";
import { teamRules } from "../data/teamRules";

export function evaluateForbiddenGroups(team: Team): number {

  let penalty = 0;

  for (const group of teamRules.forbiddenGroups) {

    const exists = group.every(player =>
      team.players.includes(player)
    );

    if (exists) {

      penalty += 40;

    }

  }

  return penalty;

}