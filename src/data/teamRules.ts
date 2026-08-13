export const teamRules = {

  //=================================================
  // POSICIONES
  //=================================================

  positions: {

    required: ["PG"],

    preferred: ["SG", "SF"],

    interior: ["PF", "C"],

    maxInterior: 1,

  },

  //=================================================
  // ATRIBUTOS
  //=================================================

  weights: {

    height: 9,

    playmaker: 9,

    shoot3: 9,

    shoot2: 8,

    speed: 8,

    handling: 7,

    defense: 7,

    weight: 5,

  },

  //=================================================
  // ROLES
  //=================================================

  roles: {

    playmaker: 5,

    shooter: 4,

    defender: 4,

    rebounder: 4,

    slasher: 3,

  },

  //=================================================
  // COMBINACIONES PROHIBIDAS
  //=================================================

  forbiddenGroups: [

    ["THAN", "KENDALL"],

    ["THAN", "LEO"],

    ["KENDALL", "LEO"],

    ["HAROLD", "NACHO"],

    ["HAROLD", "XHEXHO"],

    ["NACHO", "XHEXHO"],

    ["CHEPE", "JOSE MIGUEL"],

    ["CRIZZ COOPER", "DIEGO COOPER"],

    ["CRIZZ COOPER", "DEREK COOPER"],

    ["DIEGO COOPER", "DEREK COOPER"],

    ["ALPHARO", "ARQUI"],

  ],

};

export function cannotPlayTogether(
  playerA: string,
  playerB: string
): boolean {

  return teamRules.forbiddenGroups.some(group =>

    group.includes(playerA.toUpperCase()) &&
    group.includes(playerB.toUpperCase())

  );

}