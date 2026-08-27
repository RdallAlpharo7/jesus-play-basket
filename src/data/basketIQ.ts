export interface BasketIQ {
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

export const basketIQ: Record<string, BasketIQ> = {

  "ALPHARO": {
    creator: 10,
    scorer: 8,
    shooter: 8,
    defender: 9,
    rebounder: 5,
    screener: 2,
    rimProtector: 2,
    cutter: 7,
    hustle: 9,
    clutch: 9,
    spacing: 8,
  },

  
  "PICA": {
    creator: 9,
    scorer: 9,
    shooter: 8,
    defender: 7,
    rebounder: 5,
    screener: 2,
    rimProtector: 1,
    cutter: 8,
    hustle: 8,
    clutch: 8,
    spacing: 8,
  },

  "DEREK COOPER": {
    creator: 8,
    scorer: 8,
    shooter: 10,
    defender: 7,
    rebounder: 4,
    screener: 1,
    rimProtector: 1,
    cutter: 8,
    hustle: 8,
    clutch: 9,
    spacing: 10,
  },

  "CRIZZ COOPER": {
    creator: 7,
    scorer: 7,
    shooter: 8,
    defender: 7,
    rebounder: 5,
    screener: 3,
    rimProtector: 2,
    cutter: 8,
    hustle: 8,
    clutch: 7,
    spacing: 8,
  },

  "DIEGO COOPER": {
    creator: 5,
    scorer: 6,
    shooter: 8,
    defender: 7,
    rebounder: 5,
    screener: 3,
    rimProtector: 2,
    cutter: 8,
    hustle: 8,
    clutch: 6,
    spacing: 7,
  },

};