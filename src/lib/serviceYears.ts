export function serviceYears(opened: string, now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(now);
  const years = Number(today.slice(0, 4)) - Number(opened.slice(0, 4));
  return Math.max(0, years - Number(today.slice(5) < opened.slice(5)));
}
