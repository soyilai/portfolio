export function getTimeInXalapa(): string {
  return new Date().toLocaleString('en-US', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
