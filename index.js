function normalizeScore(score) {
  if (score > 100) return 100;
  if (score < 0) return 0;
  return score;
}

function getMedal(score) {
  let medal = "Sin medalla";

  if (score >= 90) {
    medal = "Oro";
  } else if (score >= 80) {
    medal = "Plata";
  } else if (score >= 70) {
    medal = "Bronce";
  }

  return medal;
}

const rawScore = 75;
const score = normalizeScore(rawScore);
const result = getMedal(score);

console.log("Reultado: ", result);
