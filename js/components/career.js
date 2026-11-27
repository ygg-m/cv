import { career } from "../data/career.js";
import { createElement, esc, getMonthYear } from "../helpers.js";
import { t, tr, trList } from "../i18n.js";

const job = ({ Image, Place, Role, From, To, Description }) => {
  const fromDate = getMonthYear(From);
  const toDate = To instanceof Date ? getMonthYear(To) : tr(To);

  return `
    <div
      class="collapse box box--interactive"
      tabindex="0"
    >
      <article class="row">
        <img src="${esc(Image)}" alt="${esc(Place)}" class="job__img" />
        <div class="row__text">
          <span class="row__line">${esc(Place)}</span>
          <span class="row__line row__line--accent">${esc(tr(Role))}</span>
          <span class="row__line row__line--dim">
            ${fromDate} - ${esc(toDate)}
          </span>
        </div>
      </article>
      <div class="collapse__content">
        ${trList(Description).map((str) => `<p>${esc(str)}</p>`).join("")}
      </div>
    </div>`;
};

export const Career = () =>
  createElement(`
    <section class="section" id="Career">
      <div class="section__frame">
        <div class="section__body">
          <h1 class="title">${t("career")}</h1>
          <div class="stack">
            ${career.map(job).join("")}
          </div>
        </div>
      </div>
    </section>
  `);
