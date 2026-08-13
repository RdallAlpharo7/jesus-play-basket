import type { Team } from "../types/Team";
import { playerProfiles } from "../data/playerProfiles";

function getPlayerValue(name: string): number {

  const profile = playerProfiles.find(
    p => p.name.toUpperCase() === name.toUpperCase()
  );

  if (!profile) return 0;

  return (

    profile.handling * 7 +

    profile.shoot2 * 8 +

    profile.shoot3 * 9 +

    profile.defense * 7 +

    profile.speed * 8 +

    profile.playmaker * 9 +

    profile.height * 2 +

    profile.weight * 0.5

  );

}

export function generateTeams(
  players: string[],
  teamSize = 4
): Team[] {

  const sortedPlayers = [...players].sort(
    (a, b) => getPlayerValue(b) - getPlayerValue(a)
  );

  // Pequeña variación para explorar distintas combinaciones

  for (let i = sortedPlayers.length - 1; i > 0; i--) {

    if (Math.random() > 0.35) continue;

    const j = Math.floor(Math.random() * (i + 1));

    [sortedPlayers[i], sortedPlayers[j]] = [
      sortedPlayers[j],
      sortedPlayers[i],
    ];

  }

  const numberOfTeams = Math.floor(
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

  sortedPlayers.forEach(player => {

    let weakestTeam = -1;

    for (let i = 0; i < numberOfTeams; i++) {

      if (teams[i].players.length >= teamSize)
        continue;

      if (
        weakestTeam === -1 ||
        teamScores[i] < teamScores[weakestTeam]
      ) {

        weakestTeam = i;

      }

    }

    if (weakestTeam !== -1) {

      teams[weakestTeam].players.push(player);

      teamScores[weakestTeam] += getPlayerValue(player);

    }

  });

  return teams;

}