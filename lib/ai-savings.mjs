const WEEKS_PER_MONTH = 52 / 12;

function positive(value) {
  return Math.max(0, Number(value) || 0);
}

/**
 * Schat de tijd en waarde die per maand vrijkomt.
 * `aiShare` is het deel (0–100%) van het handwerk dat AI voorbereidt: een aanname van de bezoeker zelf.
 */
export function calculateMonthlySavings({ requestsPerWeek, minutesPerRequest, hourlyRate, aiShare }) {
  const share = Math.min(100, positive(aiShare)) / 100;
  const currentHours = (positive(requestsPerWeek) * positive(minutesPerRequest) * WEEKS_PER_MONTH) / 60;
  const savedHours = currentHours * share;

  return {
    currentHours,
    savedHours,
    savedValue: savedHours * positive(hourlyRate)
  };
}

/** Aantal maanden tot een investering is terugverdiend, of null als er niets wordt bespaard. */
export function paybackMonths(investment, savedValue) {
  return savedValue > 0 ? positive(investment) / savedValue : null;
}
