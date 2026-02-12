// Regex to check for strong password: at least 8 characters, 1 uppercase letter, 1 number, 1 special character
export const STRONG_PASSWORD_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Regex to check for invalid characters in names (blocks <, >, {, })
export const INVALID_NAME_CHARS_REGEX = /[<>{}]/;

export const URL_REGEX =
  /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;

export const RESPONSE_STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  UNAUTHORIZED: "unauthorized",
};

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export const MONTH_MAP = {
  JAN: "Jan",
  FEB: "Feb",
  MAR: "Mar",
  APR: "Apr",
  MAY: "May",
  JUN: "Jun",
  JUL: "Jul",
  AUG: "Aug",
  SEP: "Sep",
  OCT: "Oct",
  NOV: "Nov",
  DEC: "Dec",
};

export const DAYS_OF_WEEK = [
  { value: "MONDAY", label: "days_of_week.monday" },
  { value: "TUESDAY", label: "days_of_week.tuesday" },
  { value: "WEDNESDAY", label: "days_of_week.wednesday" },
  { value: "THURSDAY", label: "days_of_week.thursday" },
  { value: "FRIDAY", label: "days_of_week.friday" },
  { value: "SATURDAY", label: "days_of_week.saturday" },
  { value: "SUNDAY", label: "days_of_week.sunday" },
];

export const LANGUAGES = [
  { value: "EN", label: "languages.english" },
  { value: "JA", label: "languages.japanese" },
];
