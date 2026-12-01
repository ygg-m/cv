import { ProfileData } from "../data/profile.js";
import { createElement, esc, getAge } from "../helpers.js";
import { t, tr } from "../i18n.js";

const quoteIcon = (extraClass = "") => `
  <svg
    aria-hidden="true"
    class="quote__mark ${extraClass}"
    viewBox="0 0 24 27"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"
      fill="currentColor"
    />
  </svg>`;

const qaIcon = `
  <svg
    class="skill__icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 3L4 6V11.5C4 16 7.2 19.9 12 21C16.8 19.9 20 16 20 11.5V6L12 3Z"
      stroke="currentColor"
      stroke-width="2"
      stroke-linejoin="round"
    />
    <path
      d="M8.5 12L11 14.5L15.5 9.5"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>`;

const codeIcon = `
  <svg
    class="skill__icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11 16L13 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    <path
      d="M17 15L19.6961 12.3039V12.3039C19.8639 12.1361 19.8639 11.8639 19.6961 11.6961V11.6961L17 9"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M7 9L4.32151 11.6785V11.6785C4.14394 11.8561 4.14394 12.1439 4.32151 12.3215V12.3215L7 15"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>`;

const personal = () => {
  const {
    Today,
    Personal: { Name, Birthday, City, Country },
  } = ProfileData;
  const labelClass = "personal__label";

  return `
    <div class="personal">
      <div class="personal__col personal__col--labels">
        <span class="${labelClass}">${t("name")}</span>
        <span class="${labelClass}">${t("age")}</span>
        <span class="${labelClass}">${t("from")}</span>
      </div>
      <div class="personal__col">
        <span class="personal__value personal__value--accent">${esc(Name)}</span>
        <span class="personal__value">${getAge(Today, Birthday)} ${t("years")}</span>
        <span class="personal__value">${esc(`${City}, ${tr(Country)}`)}</span>
      </div>
    </div>`;
};

const quote = () => `
  <div class="quote">
    ${quoteIcon()}
    <div class="quote__text">
      ${t("quote")}
    </div>
    <div class="quote__end">
      ${quoteIcon("quote__mark--flip")}
    </div>
  </div>`;

const skill = (icon, name, list) => `
  <div class="skill">
    <div class="skill__head">
      <span>${icon}</span>
      <span>${name}</span>
    </div>
    <div class="skill__list">
      ${list
        .map((item) => `<div class="badge badge--skill">${esc(tr(item))}</div>`)
        .join("")}
    </div>
  </div>`;

export const Profile = () => {
  const {
    Picture,
    Skills: { QA, Code },
  } = ProfileData;

  return createElement(`
    <section
      class="profile"
      id="Profile"
    >
      <div class="profile__grid">
        <article class="profile__main">
          <div class="stack">
            ${personal()}
            <div class="divider"></div>
            ${quote()}
            <div class="divider"></div>
            <div class="skills">
              ${skill(qaIcon, t("skillQA"), QA)}
              <div class="divider divider--vertical"></div>
              ${skill(codeIcon, t("skillCode"), Code)}
            </div>
          </div>
        </article>
        <img
          class="profile__photo"
          src="${esc(Picture)}"
          alt="${esc(t("profilePicAlt"))}"
          width="568"
          height="1200"
          decoding="async"
        />
      </div>
    </section>
  `);
};
