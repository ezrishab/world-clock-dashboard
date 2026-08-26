import { Clock } from "./timeData";

export function getTimeByTimezone(timezone: string): Date {
  const timeString = new Date().toLocaleString("en-US", {
    timeZone: getIANATimezone(timezone),
  });
  return new Date(timeString);
}

export function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

export function getAMPM(date: Date): string {
  const hours = date.getHours();
  return hours >= 12 ? "PM" : "AM";
}

export function format12Hour(date: Date): string {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'

  const formattedHours = String(hours).padStart(2, "0");
  return `${formattedHours}:${minutes}:${seconds} ${ampm}`;
}

export function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}

export function getIANATimezone(timezone: string): string {
  const timezoneMap: Record<string, string> = {
    IST: "Asia/Kolkata",
    JST: "Asia/Tokyo",
    CST: "Asia/Shanghai",
    ICT: "Asia/Bangkok",
    SGT: "Asia/Singapore",
    KST: "Asia/Seoul",
    GST: "Asia/Dubai",
    AST: "Asia/Riyadh",
    GMT: "Europe/London",
    CET: "Europe/Paris",
    MSK: "Europe/Moscow",
    EST: "America/New_York",
    PST: "America/Los_Angeles",
    CST_America: "America/Chicago",
    MST: "America/Denver",
    BRT: "America/Sao_Paulo",
    ART: "America/Argentina/Buenos_Aires",
    EET: "Africa/Cairo",
    SAST: "Africa/Johannesburg",
    WAT: "Africa/Lagos",
    EAT: "Africa/Nairobi",
    AEDT: "Australia/Sydney",
    NZDT: "Pacific/Auckland",
    FJT: "Pacific/Fiji",
  };

  return timezoneMap[timezone] || "UTC";
}

export function searchClocks(clocks: Clock[], query: string): Clock[] {
  if (!query.trim()) return clocks;

  const lowerQuery = query.toLowerCase();
  return clocks.filter(
    (clock) =>
      clock.country.toLowerCase().includes(lowerQuery) ||
      clock.city.toLowerCase().includes(lowerQuery) ||
      clock.timezone.toLowerCase().includes(lowerQuery)
  );
}

export function sortClocksByContinent(
  clocks: Clock[],
  continent: string
): Clock[] {
  if (continent === "All") return clocks;
  return clocks.filter((clock) => clock.continent === continent);
}

export function sortClocksByTimezone(clocks: Clock[]): Clock[] {
  return [...clocks].sort((a, b) => {
    const offsetA = parseInt(a.utcOffset.replace(/[^-0-9]/g, ""));
    const offsetB = parseInt(b.utcOffset.replace(/[^-0-9]/g, ""));
    return offsetA - offsetB;
  });
}

export function detectUserTimezone(): string {
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return timezone;
  } catch {
    return "UTC";
  }
}
