import { contacts } from "../data/contacts.js";
import { icon } from "../icons.js";
import { copyToClipboard, createElement, esc } from "../helpers.js";

const COPIED_MS = 1500;
const COPY_TIP = "Copy my email to Clipboard";
const tileClass =
  "tile tooltip box box--interactive";
const socialClass =
  "tile box box--interactive";

export const Contact = () => {
  const {
    Contact: { Email, Phone, GitHub },
    Social,
  } = contacts;

  const section = createElement(`
    <section class="section" id="Contact">
      <div class="section__frame">
        <div class="section__body">
          <h1 class="title">Reach me out!</h1>
          <div class="grid-contact">
            <button class="${tileClass}" data-tip="${COPY_TIP}" data-copy>
              ${icon(Email.Icon, "tile__icon")}
              <div>${esc(Email.Link)}</div>
            </button>
            <a href="${esc(Phone.Link)}" class="${tileClass}" data-tip="Send me a message in WhatsApp">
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
    copyButton.dataset.tip = "Copied!";
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      copyButton.dataset.tip = COPY_TIP;
    }, COPIED_MS);
  });

  return section;
};
