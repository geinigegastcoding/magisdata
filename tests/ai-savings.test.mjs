import assert from "node:assert/strict";
import test from "node:test";
import { calculateMonthlySavings, paybackMonths } from "../lib/ai-savings.mjs";

test("rekent offertes per week om naar uren en euro's per maand", () => {
  // 12 per week x 60 min = 12 uur per week = 52 uur per maand; AI bereidt de helft voor.
  assert.deepEqual(
    calculateMonthlySavings({ requestsPerWeek: 12, minutesPerRequest: 60, hourlyRate: 50, aiShare: 50 }),
    { currentHours: 52, savedHours: 26, savedValue: 1300 }
  );
});

test("begrenst onzinnige invoer", () => {
  assert.deepEqual(
    calculateMonthlySavings({ requestsPerWeek: -3, minutesPerRequest: "x", hourlyRate: 0, aiShare: 50 }),
    { currentHours: 0, savedHours: 0, savedValue: 0 }
  );
  const all = calculateMonthlySavings({ requestsPerWeek: 12, minutesPerRequest: 60, hourlyRate: 50, aiShare: 250 });
  assert.equal(all.savedHours, all.currentHours);
});

test("terugverdientijd is null zonder besparing", () => {
  assert.equal(paybackMonths(1495, 0), null);
  assert.equal(paybackMonths(1495, 1495), 1);
});
