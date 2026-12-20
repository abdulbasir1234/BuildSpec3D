export type UnitSystem = "imperial" | "metric";

/**
 * Parse US feet/inches/fractions or decimal numbers into decimal inches.
 * Accepts: "96", "96.5", "7 3/4", "7-3/4", "8' 4 1/2\"", "8ft 6in", "2.5m", "2400mm"
 */
export function parseLengthToInches(raw: string | number): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? raw : null;
  }

  const input = raw.trim().toLowerCase();
  if (!input) return null;

  // Direct metric suffixes
  const mmMatch = input.match(/^(-?\d+(?:\.\d+)?)\s*mm$/);
  if (mmMatch) return parseFloat(mmMatch[1]) / 25.4;

  const cmMatch = input.match(/^(-?\d+(?:\.\d+)?)\s*cm$/);
  if (cmMatch) return parseFloat(cmMatch[1]) / 2.54;

  const mMatch = input.match(/^(-?\d+(?:\.\d+)?)\s*m$/);
  if (mMatch) return (parseFloat(mMatch[1]) * 1000) / 25.4;

  // Explicit feet + optional inches (e.g., 8' 4 1/2", 8ft 6in, 8.5')
  const ftInMatch = input.match(
    /^(-?\d+(?:\.\d+)?)\s*(?:'|ft|feet)\s*(?:(\d+(?:\.\d+)?|\d+\s+\d+\/\d+|\d+-\d+\/\d+|\d+\/\d+)\s*(?:"|in|inches)?)?$/
  );
  if (ftInMatch) {
    const feet = parseFloat(ftInMatch[1]);
    const inchPart = ftInMatch[2] ? parseMixedFraction(ftInMatch[2]) : 0;
    if (inchPart === null) return null;
    const sign = feet < 0 ? -1 : 1;
    return sign * (Math.abs(feet) * 12 + Math.abs(inchPart));
  }

  // Strip trailing inch quote/unit and parse mixed fraction or decimal
  const cleaned = input.replace(/(?:"|in|inches)$/g, "").trim();
  return parseMixedFraction(cleaned);
}

function parseMixedFraction(str: string): number | null {
  const s = str.trim();
  if (!s) return null;

  // Mixed number: "7 3/4" or "7-3/4"
  const mixed = s.match(/^(-?\d+)[\s-]+(\d+)\/(\d+)$/);
  if (mixed) {
    const whole = parseInt(mixed[1], 10);
    const num = parseInt(mixed[2], 10);
    const den = parseInt(mixed[3], 10);
    if (den === 0) return null;
    const sign = whole < 0 ? -1 : 1;
    return sign * (Math.abs(whole) + num / den);
  }

  // Simple fraction: "3/4"
  const frac = s.match(/^(-?\d+)\/(\d+)$/);
  if (frac) {
    const num = parseInt(frac[1], 10);
    const den = parseInt(frac[2], 10);
    if (den === 0) return null;
    return num / den;
  }

  const dec = Number(s);
  return Number.isFinite(dec) ? dec : null;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * Format decimal inches as architectural US fractional inches (e.g. `7 3/8"` or `8' 4 1/2"`).
 */
export function formatInchesFraction(
  inches: number,
  precisionDenom: 8 | 16 | 32 = 16,
  includeFeet = false
): string {
  if (!Number.isFinite(inches)) return '0"';
  const sign = inches < 0 ? "-" : "";
  const abs = Math.abs(inches);

  const roundedTicks = Math.round(abs * precisionDenom);
  let wholeInches = Math.floor(roundedTicks / precisionDenom);
  const remTicks = roundedTicks % precisionDenom;

  if (includeFeet && wholeInches >= 12) {
    const feet = Math.floor(wholeInches / 12);
    wholeInches = wholeInches % 12;
    const fracStr = formatTicks(remTicks, precisionDenom);
    if (wholeInches === 0 && !fracStr) return `${sign}${feet}' 0"`;
    return `${sign}${feet}' ${wholeInches}${fracStr ? ` ${fracStr}` : ""}"`;
  }

  const fracStr = formatTicks(remTicks, precisionDenom);
  if (wholeInches === 0 && fracStr) return `${sign}${fracStr}"`;
  return `${sign}${wholeInches}${fracStr ? ` ${fracStr}` : ""}"`;
}

function formatTicks(remTicks: number, denom: number): string {
  if (remTicks === 0) return "";
  const d = gcd(remTicks, denom);
  return `${remTicks / d}/${denom / d}`;
}

export function formatLength(
  inches: number,
  unit: UnitSystem = "imperial",
  options: { includeFeet?: boolean; precision?: 8 | 16 | 32 } = {}
): string {
  if (unit === "metric") {
    const mm = inches * 25.4;
    if (Math.abs(mm) >= 1000) {
      return `${(mm / 1000).toFixed(3)} m`;
    }
    return `${Math.round(mm)} mm`;
  }
  return formatInchesFraction(inches, options.precision ?? 16, options.includeFeet ?? false);
}

export function formatDecimalInches(inches: number, unit: UnitSystem = "imperial"): string {
  if (unit === "metric") {
    return `${(inches * 25.4).toFixed(1)} mm`;
  }
  return `${inches.toFixed(2)}"`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
