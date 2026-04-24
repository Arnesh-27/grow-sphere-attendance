// Growth monitoring utility - checks if child's height/weight is below healthy range
// Simplified healthy ranges by age (approximate for Anganwadi children 0-6 years)

const HEALTHY_RANGES = {
  // age in years: { minHeight (cm), minWeight (kg) }
  0: { minHeight: 45, minWeight: 2.5 },
  1: { minHeight: 68, minWeight: 7 },
  2: { minHeight: 80, minWeight: 9.5 },
  3: { minHeight: 87, minWeight: 11 },
  4: { minHeight: 95, minWeight: 13 },
  5: { minHeight: 100, minWeight: 14.5 },
  6: { minHeight: 106, minWeight: 16 },
};

export function getAgeFromDob(dob) {
  if (!dob) return null;
  const birth = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) {
    age--;
  }
  return Math.max(0, Math.min(age, 6));
}

export function checkGrowthAlert(height, weight, dob) {
  const age = getAgeFromDob(dob);
  if (age === null) return null;
  
  const range = HEALTHY_RANGES[age];
  if (!range) return null;

  const h = parseFloat(height);
  const w = parseFloat(weight);
  const alerts = [];

  if (!isNaN(h) && h > 0 && h < range.minHeight) {
    alerts.push("height");
  }
  if (!isNaN(w) && w > 0 && w < range.minWeight) {
    alerts.push("weight");
  }

  if (alerts.length === 0) return null;

  return {
    age,
    alerts,
    expectedMinHeight: range.minHeight,
    expectedMinWeight: range.minWeight,
    actualHeight: h,
    actualWeight: w,
  };
}
