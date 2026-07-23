import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

function getPlayerValue(name: string): number {
  const profile = playerProfiles.find(
    (p) => p.name.toUpperCase() === name.toUpperCase()
  );

  if (!profile) return 0;

  return (
    profile.overall * 100 +
    profile.height +
    profile.weight / 10
  );
}

export function generateTeams(
  players: string[],
  teamSize = 4
): Team[] {

  const sortedPlayers = [...players].sort(
    (a, b) => getPlayerValue(b) - getPlayerValue(a)
  );

  const numberOfTeams = Math.ceil(
    sortedPlayers.length / teamSize
  );

  const teams: Team[] = Array.from(
    { length: numberOfTeams },
    (_, index) => ({
      id: String.fromCharCode(65 + index),
      players: [],
      wins: 0,
      losses: 0,
    })
  );

  const teamScores = Array(numberOfTeams).fill(0);

  sortedPlayers.forEach((player) => {

    let weakestTeam = 0;

    for (let i = 1; i < numberOfTeams; i++) {
      if (teamScores[i] < teamScores[weakestTeam]) {
        weakestTeam = i;
      }
    }

    teams[weakestTeam].players.push(player);

    teamScores[weakestTeam] += getPlayerValue(player);
  });

  return teams;
}