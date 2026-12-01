import { createElement } from "../helpers.js";
import { t } from "../i18n.js";

const NAME = "Ygor Goulart";

const letters = [...NAME]
  .map((c) =>
    c === " "
      ? `<span class="hero__space"> </span>`
      : `<span class="hero__letter" aria-hidden="true">${c}</span>`,
  )
  .join("");

export const Hero = () => {
  const el = createElement(`
    <div class="hero">
      <div class="hero__content">
        <div class="hero__inner">
          <p class="hero__hi">${t("heroHi")}</p>
          <h1 class="hero__name" aria-label="${NAME}">${letters}</h1>
          <p class="hero__role">${t("heroRole")}</p>
          <a
            href="#Projects"
            class="hero__cta"
          >
            ${t("heroCta")}
          </a>
        </div>
      </div>
    </div>
  `);
  return el;
};
