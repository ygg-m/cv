import { contacts } from "../data/contacts.js";
import { icon } from "../icons.js";
import { createElement, esc } from "../helpers.js";
import { t } from "../i18n.js";

const linkClass =
  "footer__link";

export const Footer = () => {
  const {
    Contact: { GitHub },
    Social,
  } = contacts;
  const year = new Date().getFullYear();

  return createElement(`
    <footer class="footer">
      <div>
        <h1 class="footer__logo">YG</h1>
        <p class="footer__tagline">${t("footerTagline")}</p>
        <p>Copyright © ${year} - ${t("footerRights")}</p>
      </div>
      <div>
        <div class="footer__links">
          <a href="${esc(GitHub.Link)}" class="${linkClass}">${icon(GitHub.Icon, "tile__icon")}</a>
          ${Social.map(
            ({ Link, Icon }) =>
              `<a href="${esc(Link)}" class="${linkClass}">${icon(Icon, "tile__icon")}</a>`
          ).join("")}
        </div>
      </div>
    </footer>
  `);
};
