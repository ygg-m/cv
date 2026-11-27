const monthNames = [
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

export const getAge = (today, birthday) => {
  const diffInMs = today.getTime() - birthday.getTime();
  const diffInYears = diffInMs / (1000 * 60 * 60 * 24 * 365);
  const age = Math.round(diffInYears * 100) / 100;
  return Math.floor(age);
};

export const getMonthYear = (date) => {
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  return `${month}/${year}`;
};

export const copyToClipboard = (str) => {
  navigator.clipboard
    .writeText(str)
    .catch((err) => console.error("Failed to copy: ", err));
};

const htmlEscapes = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escapes text so it is safe to interpolate into an HTML template. */
export const esc = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => htmlEscapes[ch]);

/** Builds a DOM element from an HTML string. */
export const createElement = (html) => {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
};
