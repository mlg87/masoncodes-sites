export type Level = "blue" | "amber" | "red";

// The app's own thresholds (mlg87/lcj, clusage-menubar/README.md): amber from 70% used, red from
// 90%. The menu bar layouts draw the same three levels in their own colors.
export function level(used: number): Level {
  if (used >= 90) {
    return "red";
  }
  return used >= 70 ? "amber" : "blue";
}

// `expected` is where an even burn would be by now. Within 2 points of it the app says "On pace".
export function paceVerdict(used: number, expected: number, runsOutIn: string): string {
  const reserve = expected - used;
  if (reserve > 2) {
    return `${Math.round(reserve)}% in reserve`;
  }
  return reserve >= -2 ? "On pace" : `Runs out in ${runsOutIn}`;
}
