import type { Team } from "../types/Team";
import { chemistryRules } from "../data/teamChemistry";

function hasRule(
  playerA: string,
  playerB: string,
  rule: "avoid" | "never"
): boolean {

  return chemistryRules.some(r => {

    const samePlayers =

      (r.playerA === playerA && r.playerB === playerB) ||

      (r.playerA === playerB && r.playerB === playerA);

    return samePlayers && r.rule === rule;

  });

}

export function hasNeverRule(team: Team): boolean {

  for (let i = 0; i < team.players.length; i++) {

    for (let j = i + 1; j < team.players.length; j++) {

      if (
        hasRule(
          team.players[i],
          team.players[j],
          "never"
        )
      ) {
        return true;
      }

    }

  }

  return false;

}

export function hasAvoidRule(team: Team): boolean {

  for (let i = 0; i < team.players.length; i++) {

    for (let j = i + 1; j < team.players.length; j++) {

      if (
        hasRule(
          team.players[i],
          team.players[j],
          "avoid"
        )
      ) {
        return true;
      }

    }

  }

  return false;

}