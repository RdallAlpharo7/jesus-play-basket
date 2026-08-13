export type Position = "PG" | "SG" | "SF" | "PF" | "C";

export type PlayerRole =
  | "playmaker"
  | "shooter"
  | "slasher"
  | "defender"
  | "interior"
  | "rebounder"
  | "rimProtector";

export interface PlayerProfile {
  name: string;

  primaryPosition: Position;
  secondaryPosition?: Position;

  height: number;
  weight: number;

  handling: number;
  shoot2: number;
  shoot3: number;
  defense: number;
  speed: number;
  playmaker: number;

  roles: PlayerRole[];
}