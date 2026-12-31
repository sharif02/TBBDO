export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Lohit rokto konika (red cell) er hishabe ke kake dite pare.
export function canGive(from, to) {
  const antigens = (group) => group.replace(/[+-]/, "").replace("O", "").split("").filter(Boolean);
  const aboOk = antigens(from).every((a) => antigens(to).includes(a));
  const rhOk = from.endsWith("-") || to.endsWith("+");
  return aboOk && rhOk;
}
