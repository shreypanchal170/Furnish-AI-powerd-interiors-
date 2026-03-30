export function scoreLayout(layout: any[]) {
  let score = 100;

  layout.forEach((item) => {
    // Simplified checks for MVP
    if (item.clearance && item.clearance < 750) {
      score -= 20;
    }
  });

  return score;
}
