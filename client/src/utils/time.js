export function timeAgo(dateValue) {
  const now = new Date();
  const added = new Date(dateValue);
  const diffMs = now - added;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins} mins`;
  if (diffHours < 24) return `${diffHours} hours`;
  return `${diffDays} days`;
}

export function temperatureClass(score) {
  if (score > 10) return "hot";
  if (score < -10) return "cold";
  return "neutral";
}
