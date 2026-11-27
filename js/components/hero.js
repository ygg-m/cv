import { createElement } from "../helpers.js";

export const Hero = () =>
  createElement(`
    <div class="hero">
      <div class="hero__content">
        <div class="hero__inner">
          <p class="hero__hi">Hi! I'm</p>
          <h1 class="hero__name">
            Ygor Goulart
          </h1>
          <p class="hero__role">Developer & Designer</p>
          <a
            href="#Projects"
            class="hero__cta"
          >
            See my Projects
          </a>
        </div>
      </div>
    </div>
  `);
