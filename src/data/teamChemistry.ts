export type ChemistryRule = {
  playerA: string;
  playerB: string;
  rule: "avoid" | "never";
};

export const chemistryRules: ChemistryRule[] = [

  {
    playerA: "MARIO",
    playerB: "WILL",
    rule: "never",
  },

  {
    playerA: "MARIO",
    playerB: "ARQUI",
    rule: "avoid",
  },

  {
    playerA: "ALPHARO",
    playerB: "ARQUI",
    rule: "avoid",
  },

  {
    playerA: "KENNETH",
    playerB: "DEREK COOPER",
    rule: "avoid",
  },

];