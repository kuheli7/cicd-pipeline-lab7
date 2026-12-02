// Library fine rules:
//   Rs 2 per day for the first 7 late days,
//   Rs 5 per day after that,
//   and never more than Rs 200 in total.
const FIRST_WEEK_RATE = 2;
const LATER_RATE = 5;
const MAX_FINE = 200;

function calculateFine(daysLate) {
  if (!Number.isInteger(daysLate) || daysLate < 0) {
    throw new Error("daysLate must be a whole number, 0 or more");
  }
  const firstWeek = Math.min(daysLate, 7) * FIRST_WEEK_RATE;
  const later = Math.max(daysLate - 7, 0) * LATER_RATE;
  return Math.min(firstWeek + later, MAX_FINE);
}

module.exports = { calculateFine, FIRST_WEEK_RATE, LATER_RATE, MAX_FINE };
