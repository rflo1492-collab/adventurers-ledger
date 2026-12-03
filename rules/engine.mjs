// Pure rules primitives; no UI or persistence dependencies.
export function abilityModifier(score) {
  if (!Number.isInteger(score) || score < 1 || score > 30) throw new RangeError("Invalid ability score");
  return Math.floor((score - 10) / 2);
}
export function proficiencyBonus(level) {
  if (!Number.isInteger(level) || level < 1 || level > 20) throw new RangeError("Invalid character level");
  return 2 + Math.floor((level - 1) / 4);
}
export function checkModifier(score, level, proficiency = "none") {
  const pb = proficiencyBonus(level);
  const bonuses = {none:0, half:Math.floor(pb/2), proficient:pb, expertise:2*pb};
  if (!Object.hasOwn(bonuses, proficiency)) throw new Error("Unknown proficiency");
  return abilityModifier(score) + bonuses[proficiency];
}
export function spellSaveDC(score, level) { return 8 + checkModifier(score, level, "proficient"); }
export function availableFeatures(features, {ruleset, classLevel}) {
  if (![2014,2024].includes(ruleset)) throw new Error("Unknown ruleset");
  proficiencyBonus(classLevel);
  return features.filter(f => f.ruleset === ruleset && f.verification === "verified" && f.enabled === true && Number.isInteger(f.unlockLevel) && f.unlockLevel >= 1 && f.unlockLevel <= classLevel);
}
export function recoverResource(resource, rest) {
  if (!["short","long"].includes(rest)) throw new Error("Unknown rest");
  if (!Number.isInteger(resource.max) || !Number.isInteger(resource.remaining) || resource.remaining < 0 || resource.remaining > resource.max) throw new Error("Invalid resource");
  const recovers = resource.recovery === rest || (rest === "long" && resource.recovery === "short");
  return {...resource, remaining: recovers ? resource.max : resource.remaining};
}
export function spendResource(resource, amount=1) {
  if (!Number.isInteger(amount) || amount < 1 || !Number.isInteger(resource.remaining) || resource.remaining < amount || resource.remaining > resource.max) throw new Error("Insufficient or invalid resource");
  return {...resource, remaining:resource.remaining-amount};
}
