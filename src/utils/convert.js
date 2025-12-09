export function convertTemp(celsius, unit) {
  if (celsius === undefined || celsius === null) return "-";

  if (unit === "F") {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}
