export const forbiddenPairs = [
  ["CRIZZ COOPER", "DIEGO COOPER"],
  ["CRIZZ COOPER", "DEREK COOPER"],
  ["DIEGO COOPER", "DEREK COOPER"],
  ["ALPHARO", "ARQUI"],
];

export function cannotPlayTogether(
  playerA: string,
  playerB: string
): boolean {
  return forbiddenPairs.some(([a, b]) => {
    return (
      (a === playerA && b === playerB) ||
      (a === playerB && b === playerA)
    );
  });
}