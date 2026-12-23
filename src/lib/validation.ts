/** Gemeinsame Prüfregeln für Formulare (Broschüre und Projektanfrage). */

export function isValidEmail(val: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailRegex.test(val.trim());
}

/** Leere Eingabe gilt als gültig. Ob das Feld Pflicht ist, entscheidet das jeweilige Formular. */
export function isValidPhone(val: string): boolean {
  const trimmed = val.trim();
  if (!trimmed) return true;

  // Allowed characters: leading '+' or '00', digits, spaces, hyphens, slashes, parentheses, dots
  const allowedCharsRegex = /^(\+|00)?[0-9\s/().-]+$/;
  if (!allowedCharsRegex.test(trimmed)) {
    return false;
  }

  // Extract raw digits
  const digitsOnly = trimmed.replace(/\D/g, "");

  // Must be between 6 digits (shortest valid landline) and 15 digits (ITU-T E.164 max)
  if (digitsOnly.length < 6 || digitsOnly.length > 15) {
    return false;
  }

  // Reject obvious dummy inputs (all identical digits like 0000000 or 1111111)
  if (/^(\d)\1+$/.test(digitsOnly)) {
    return false;
  }

  return true;
}
