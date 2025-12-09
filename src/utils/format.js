export function formatDayLabel(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { weekday: "long" });
}

export function formatHourLabel(timeStr, index) {
  const hour = parseInt(timeStr.split(":")[0], 10);
  const h12 = ((hour + 11) % 12) + 1;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${h12.toString().padStart(2, "0")}:00 ${suffix}`;
}

export function formatTimeLabel(timeStr) {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":");
  const hour = parseInt(h);
  const h12 = ((hour + 11) % 12) + 1;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${h12}:${m} ${suffix}`;
}

export function formatFullDateTime() {
  const now = new Date();
  const weekday = now.toLocaleDateString(undefined, { weekday: "long" });
  const time = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${weekday}, ${time}`;
}
