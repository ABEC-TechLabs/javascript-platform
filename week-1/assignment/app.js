// week-1/assignment-1/app.js
const moment = require('moment');

// optional: pass birthdate as first arg like: node app.js 2000-01-15
const input = process.argv[2] || "2000-07-21";

// parse birthdate (validate basic format)
const birthDate = moment(input, "YYYY-MM-DD", true);
if (!birthDate.isValid()) {
  console.error("Invalid date. Use YYYY-MM-DD. Example: node app.js 2000-07-21");
  process.exit(1);
}

const today = moment();

// compute years, months, days without mutating original
const years = today.diff(birthDate, 'years');
const afterYears = birthDate.clone().add(years, 'years');

const months = today.diff(afterYears, 'months');
const afterMonths = afterYears.clone().add(months, 'months');

const days = today.diff(afterMonths, 'days');

console.log(`Birthdate: ${birthDate.format("YYYY-MM-DD")}`);
console.log(`Today:     ${today.format("YYYY-MM-DD")}`);
console.log(`You are ${years} years, ${months} months, and ${days} days old.`);