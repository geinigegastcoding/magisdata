// Neemt een resultaat uit een tool mee naar het contactformulier. Blijft in de browser tot iemand zelf verstuurt.
const KEY = "magisdata-prefill";
export type Prefill = { software?: string; question?: string };

export function savePrefill(value: Prefill) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // Zonder opslag opent het formulier gewoon leeg.
  }
}

export function takePrefill(): Prefill | null {
  try {
    const value = window.sessionStorage.getItem(KEY);
    window.sessionStorage.removeItem(KEY);
    return value ? (JSON.parse(value) as Prefill) : null;
  } catch {
    return null;
  }
}
