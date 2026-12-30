const CREDIT_DECISION_PATTERN =
  /\b(aprueb\w*|aprobaci\w*|pr[eé]stamo\w*|cr[eé]dito\w*|calific\w*|me\s+dan\s+plata|cupo)\b/i;

export function requiresImfEscalation(query: string): boolean {
  return CREDIT_DECISION_PATTERN.test(query);
}