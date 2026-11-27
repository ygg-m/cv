import { createElement } from "../helpers.js";
import { t } from "../i18n.js";

export const Hero = () =>
  createElement(`
    <div class="hero">
      <div class="hero__content">
        <div class="hero__inner">
          <p class="hero__hi">${t("heroHi")}</p>
          <h1 class="hero__name">
            Ygor Goulart
          </h1>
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
