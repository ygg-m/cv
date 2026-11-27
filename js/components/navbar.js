import { contacts } from "../data/contacts.js";
import { createElement, esc } from "../helpers.js";

const links = [
  ["#Profile", "Profile"],
  ["#Education", "Education"],
  ["#Career", "Experiences"],
  ["#Projects", "Projects"],
  ["#Contact", "Contact"],
];

export const Navbar = () => {
  const { Resume } = contacts;

  return createElement(`
    <div class="navbar">
      <a
        href="#"
        class="navbar__logo"
      >
        YG
      </a>
      <div class="navbar__links">
        ${links
          .map(
            ([href, label]) =>
              `<a class="navbar__link" href="${href}">${label}</a>`
          )
          .join("")}
        <a
          href="${esc(Resume.Link)}"
          class="navbar__link navbar__link--resume"
        >
          Resume
        </a>
      </div>
    </div>
  `);
};
