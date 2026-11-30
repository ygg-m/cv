import { project } from "../data/project.js";
import { icon } from "../icons.js";
import { createElement, esc } from "../helpers.js";
import { t, tr } from "../i18n.js";

const VISIBLE_COUNT = 3;

// Module-level so "Show More" survives language re-renders.
let showMore = false;

const iconLink = (href, name) => `
  <a
    href="${esc(href)}"
    class="icon-link"
  >
    ${icon(name)}
  </a>`;

const card = ({ Thumbnail, Name, Description, Tags, GitHub, Behance, Link, LiveLabel }) => `
  <div class="card box">
    <div>
      ${
        Thumbnail
          ? `<figure>
        <img src="${esc(Thumbnail)}" alt="${esc(Name)}" width="960" height="646" loading="lazy" decoding="async" />
      </figure>`
          : ""
      }

      <div class="card__body">
        <h2 class="card__title">${esc(Name)}</h2>
        <p>${esc(tr(Description))}</p>
      </div>
    </div>

    <div class="card__tags">
      ${Tags.map(
        (tag) =>
          `<span class="badge badge--tag">${esc(tag)}</span>`
      ).join("")}
    </div>

    <div class="card__footer">
      <div class="card__icons">
        ${iconLink(GitHub, "github")}
        ${Behance ? iconLink(Behance, "behance") : ""}
      </div>
      ${
        Link === ""
          ? `<a href="#Projects" class="card__soon">${t("soon")}</a>`
          : `<a href="${esc(Link)}" class="card__live">${LiveLabel ? esc(tr(LiveLabel)) : t("live")}</a>`
      }
    </div>
  </div>`;

export const Project = () => {
  const section = createElement(`
    <section class="section section--alt" id="Projects">
      <div class="section__frame">
        <div class="section__body">
          <h1 class="title">${t("projects")}</h1>
          <div class="grid-projects" data-cards></div>
          <button
            class="toggle-btn"
            data-toggle
          ></button>
        </div>
      </div>
    </section>
  `);

  const cards = section.querySelector("[data-cards]");
  const toggle = section.querySelector("[data-toggle]");

  toggle.hidden = project.length <= VISIBLE_COUNT;

  const render = () => {
    const visible = showMore ? project : project.slice(0, VISIBLE_COUNT);
    cards.innerHTML = visible.map(card).join("");
    toggle.textContent = t(showMore ? "showLess" : "showMore");
  };

  toggle.addEventListener("click", () => {
    showMore = !showMore;
    render();
  });

  render();
  return section;
};
