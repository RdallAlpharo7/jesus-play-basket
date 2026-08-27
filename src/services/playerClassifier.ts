import { playerProfiles } from "../data/playerProfiles";
import type { PlayerProfile } from "../types/PlayerProfile";

export interface ClassifiedPlayers {
  PG: PlayerProfile[];
  SG: PlayerProfile[];
  SF: PlayerProfile[];
  PF: PlayerProfile[];
  C: PlayerProfile[];

  playmakers: PlayerProfile[];
  shooters: PlayerProfile[];
  slashers: PlayerProfile[];
  defenders: PlayerProfile[];
  interiors: PlayerProfile[];
  rebounders: PlayerProfile[];
  rimProtectors: PlayerProfile[];

  // Jugadores que todavía no tienen PlayerProfile
  unclassified: string[];
}

export function classifyPlayers(
  playerNames: string[]
): ClassifiedPlayers {

  const classified: ClassifiedPlayers = {
    PG: [],
    SG: [],
    SF: [],
    PF: [],
    C: [],

    playmakers: [],
    shooters: [],
    slashers: [],
    defenders: [],
    interiors: [],
    rebounders: [],
    rimProtectors: [],

    unclassified: [],
  };

  playerNames.forEach((name) => {

    const cleanName = name.trim();

    if (!cleanName) {
      return;
    }

    const profile = playerProfiles.find(
      (p) =>
        p.name.toUpperCase() === cleanName.toUpperCase()
    );

    // =====================================
    // JUGADOR SIN PERFIL
    // =====================================

    if (!profile) {

      classified.unclassified.push(cleanName);

      return;
    }

    // =====================================
    // POSICIÓN PRINCIPAL
    // =====================================

    classified[profile.primaryPosition].push(profile);

    // =====================================
    // ROLES
    // =====================================

    profile.roles.forEach((role) => {

      switch (role) {

        case "playmaker":
          classified.playmakers.push(profile);
          break;

        case "shooter":
          classified.shooters.push(profile);
          break;

        case "slasher":
          classified.slashers.push(profile);
          break;

        case "defender":
          classified.defenders.push(profile);
          break;

        case "interior":
          classified.interiors.push(profile);
          break;

        case "rebounder":
          classified.rebounders.push(profile);
          break;

        case "rimProtector":
          classified.rimProtectors.push(profile);
          break;

      }

    });

  });

  return classified;
}