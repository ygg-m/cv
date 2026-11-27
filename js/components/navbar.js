import { contacts } from "../data/contacts.js";
import { createElement, esc } from "../helpers.js";
import { getLang, setLang, t } from "../i18n.js";

const links = [
  ["#Profile", "navProfile"],
  ["#Education", "navEducation"],
  ["#Career", "navCareer"],
  ["#Projects", "navProjects"],
  ["#Contact", "navContact"],
];

export const Navbar = () => {
  const { Resume } = contacts;
  const isPt = getLang() === "pt";

  const navbar = createElement(`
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
            ([href, key]) =>
              `<a class="navbar__link" href="${href}">${t(key)}</a>`
          )
          .join("")}
        <a
          href="${esc(Resume.Link)}"
          class="navbar__link navbar__link--resume"
        >
          ${t("resume")}
        </a>
        <button
          type="button"
          class="lang-switch"
          role="switch"
          aria-checked="${isPt}"
          aria-label="${esc(t("langSwitch"))}"
          data-lang-switch
        >
          <span class="lang-switch__label">EN</span>
          <span class="lang-switch__label">BR</span>
          <span class="lang-switch__thumb" aria-hidden="true">${isPt ? "BR" : "EN"}</span>
        </button>
      </div>
    </div>
  `);

  navbar
    .querySelector("[data-lang-switch]")
    .addEventListener("click", () => setLang(isPt ? "en" : "pt"));

  return navbar;
};
