import { education } from "../data/education.js";
import { createElement, esc, getMonthYear } from "../helpers.js";
import { t, tr, trList } from "../i18n.js";

const graduation = ({ Place, Course, From, To, Image }) => {
  const toDate = To instanceof Date ? getMonthYear(To) : tr(To);

  return `
  <article class="row row--stack box">
    <img src="${esc(Image)}" alt="${esc(tr(Place))}" class="graduation__img" />
    <div class="row__text">
      <span class="row__line">${esc(tr(Place))}</span>
      <span class="row__line row__line--accent">
        ${esc(tr(Course))} <span class="row__tag">${t("bachelor")}</span>
      </span>
      <span class="row__line row__line--dim">
        ${getMonthYear(From)} - ${esc(toDate)}
      </span>
    </div>
  </article>`;
};

const course = ({ Place, Course, Image }) => `
  <div
    class="collapse collapse--arrow box box--interactive"
    tabindex="0"
  >
    <article class="row">
      ${Image ? `<img src="${esc(Image)}" alt="${esc(tr(Place))}" class="course__img" />` : ""}
      <span class="row__line">${esc(tr(Place))}</span>
    </article>
    <div class="collapse__content">
      ${trList(Course).map((item) => `<p>${esc(item)}</p>`).join("")}
    </div>
  </div>`;

export const Education = () => {
  const { Graduations, Courses } = education;

  return createElement(`
    <section class="section section--alt" id="Education">
      <div class="section__frame">
        <div class="section__body">
          <h1 class="title">${t("education")}</h1>
          <section class="grid-2">
            ${Graduations.map(graduation).join("")}
          </section>
          <div class="divider"></div>
          <h1 class="title">${t("courses")}</h1>
          <section class="grid-courses">
            ${Courses.map(course).join("")}
          </section>
        </div>
      </div>
    </section>
  `);
};
