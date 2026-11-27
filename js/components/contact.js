import { contacts } from "../data/contacts.js";
import { icon } from "../icons.js";
import { copyToClipboard, createElement, esc } from "../helpers.js";
import { t } from "../i18n.js";

const COPIED_MS = 1500;
const tileClass =
  "tile tooltip box box--interactive";
const socialClass =
  "tile box box--interactive";

export const Contact = () => {
  const COPY_TIP = t("copyTip");
  const {
    Contact: { Email, Phone, GitHub },
    Social,
  } = contacts;

  const section = createElement(`
    <section class="section" id="Contact">
      <div class="section__frame">
        <div class="section__body">
          <h1 class="title">${t("reach")}</h1>
          <div class="grid-contact">
            <button class="${tileClass}" data-tip="${esc(COPY_TIP)}" data-copy>
              ${icon(Email.Icon, "tile__icon")}
              <div>${esc(Email.Link)}</div>
            </button>
            <a href="${esc(Phone.Link)}" class="${tileClass}" data-tip="${esc(t("whatsappTip"))}">
              ${icon(Phone.Icon, "tile__icon")}
              ${esc(Phone.Name)}
            </a>

            <a
              href="${esc(GitHub.Link)}"
              class="tile tile--span tile--wide box box--interactive"
            >
              ${icon(GitHub.Icon, "tile__icon--lg")} ${esc(GitHub.Name)}
            </a>
          </div>

          <div class="divider"></div>

          <div class="socials">
            ${Social.map(
              ({ Link, Icon }) =>
                `<a href="${esc(Link)}" class="${socialClass}">${icon(Icon, "tile__icon--lg")}</a>`
            ).join("")}
          </div>
        </div>
      </div>
    </section>
  `);

  const copyButton = section.querySelector("[data-copy]");
  let timeout;
  copyButton.addEventListener("click", () => {
    copyToClipboard(Email.Link);
    copyButton.dataset.tip = t("copied");
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      copyButton.dataset.tip = COPY_TIP;
    }, COPIED_MS);
  });

  return section;
};
