import { career } from "../data/career.js";
import { createElement, esc, getMonthYear } from "../helpers.js";
import { t, tr, trList } from "../i18n.js";

const MS_PER_YEAR = 365.2425 * 24 * 60 * 60 * 1000;

const dates = ({ From, To }) =>
  `${getMonthYear(From)} - ${To instanceof Date ? getMonthYear(To) : tr(To)}`;

/** Greedy lane assignment so overlapping jobs sit on separate rows. */
const assignLanes = (jobs) => {
  const laneEnds = [];
  return [...jobs]
    .sort((a, b) => a.From - b.From)
    .map((job) => {
      const end = job.To instanceof Date ? job.To : new Date();
      let lane = laneEnds.findIndex((laneEnd) => laneEnd <= job.From);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = end;
      return { job, lane, end };
    });
};

const bar = ({ job, lane, end }, index, origin) => {
  const from = (job.From - origin) / MS_PER_YEAR;
  const span = (end - job.From) / MS_PER_YEAR;
  return `
    <button
      type="button"
      class="timeline__job"
      data-job="${index}"
      aria-expanded="false"
      style="--from:${from};--span:${span};--lane:${lane}"
    >
      <img src="${esc(job.Image)}" alt="" class="timeline__job-img" />
      <span class="timeline__job-text">
        <span class="timeline__job-place">${esc(job.Place)}</span>
        <span class="timeline__job-role">${esc(tr(job.Role))}</span>
      </span>
    </button>`;
};

const detail = (job) => `
  <div class="timeline__detail-content">
  <article class="row row--column">
    <img src="${esc(job.Image)}" alt="${esc(job.Place)}" class="job__img" />
    <div class="row__text">
      <span class="row__line">${esc(job.Place)}</span>
      <span class="row__line row__line--accent">${esc(tr(job.Role))}</span>
      <span class="row__line row__line--dim">${esc(dates(job))}</span>
    </div>
  </article>
  <div class="timeline__detail-text">
    ${trList(job.Description).map((str) => `<p>${esc(str)}</p>`).join("")}
  </div>
  </div>`;

export const Career = () => {
  const now = new Date();
  const firstYear = Math.min(...career.map(({ From }) => From.getFullYear()));
  const years = now.getFullYear() - firstYear + 1;
  const origin = new Date(firstYear, 0, 1);
  const placed = assignLanes(career);
  const lanes = Math.max(...placed.map(({ lane }) => lane)) + 1;
  const todayAt = (now - origin) / MS_PER_YEAR;

  const ticks = Array.from(
    { length: years },
    (_, i) =>
      `<li class="timeline__year" style="--at:${i}"><span>${firstYear + i}</span></li>`,
  ).join("");

  const section = createElement(`
    <section class="section" id="Career">
      <div class="section__frame">
        <div class="section__body timeline__body">
          <h1 class="title">${t("career")}</h1>
          <div class="timeline-wrap">
          <div class="timeline" tabindex="-1">
            <div class="timeline__track">
              <div
                class="timeline__canvas"
                style="--years:${years};--lanes:${lanes};--today:${todayAt}"
              >
                <ol class="timeline__years">${ticks}</ol>
                <div class="timeline__line"></div>
                <div class="timeline__today">
                  <span class="timeline__today-label">${esc(tr({ en: "Today", pt: "Hoje" }))}</span>
                  <span class="timeline__today-dot"></span>
                </div>
                ${placed.map((p, i) => bar(p, i, origin)).join("")}
              </div>
            </div>
          </div>
          </div>
          <div class="timeline__detail" aria-live="polite">
            <div class="timeline__detail-inner box"></div>
          </div>
        </div>
      </div>
    </section>
  `);

  const panel = section.querySelector(".timeline__detail");
  const panelBody = section.querySelector(".timeline__detail-inner");
  const buttons = [...section.querySelectorAll(".timeline__job")];
  let selected = -1;
  let settle;
  let unlockTimer;
  const frame = section.querySelector(".section__frame");
  const body = section.querySelector(".section__body");

  // The section is vertically centred while closed. Opening eases it up to
  // where the taller content is centred, then pins it there so swapping
  // companies never moves it; closing eases back to the closed centre.
  const lock = () => {
    clearTimeout(unlockTimer);
    if (frame.style.alignItems === "start") return;
    const top = body.getBoundingClientRect().top - frame.getBoundingClientRect().top;
    const openHeight = body.offsetHeight - panel.offsetHeight + panelBody.scrollHeight;
    const target = Math.max(0, (frame.clientHeight - openHeight) / 2);
    // Start from the current spot without a transition, so there is no jump.
    body.style.transition = "none";
    body.style.marginTop = `${top}px`;
    frame.style.alignItems = "start";
    body.getBoundingClientRect();
    body.style.transition = "";
    body.style.marginTop = `${target}px`;
  };
  const unlock = () => {
    const closedHeight = body.offsetHeight - panel.offsetHeight;
    const centred = Math.max(0, (frame.clientHeight - closedHeight) / 2);
    body.style.marginTop = `${centred}px`;
    unlockTimer = setTimeout(() => {
      // Release without a transition, or the cleared margin animates and bounces.
      body.style.transition = "none";
      body.style.marginTop = "";
      frame.style.alignItems = "";
      body.getBoundingClientRect();
      body.style.transition = "";
    }, 350);
  };

  // Swapping content while open: animate the height from old to new so the
  // page below grows/shrinks smoothly instead of jumping.
  const swapDetail = (job) => {
    const wasOpen = panel.classList.contains("is-open");
    const from = panelBody.offsetHeight;
    panelBody.style.height = "auto";
    panelBody.innerHTML = detail(job);
    if (!wasOpen) {
      panelBody.style.height = "";
      return;
    }
    const to = panelBody.scrollHeight;
    panelBody.style.height = `${from}px`;
    panelBody.getBoundingClientRect(); // commit the starting height
    panelBody.style.height = `${to}px`;
    clearTimeout(settle);
    settle = setTimeout(() => {
      panelBody.style.height = "";
    }, 350);
  };

  buttons.forEach((button, i) => {
    button.addEventListener("click", () => {
      const open = selected !== i;
      selected = open ? i : -1;
      buttons.forEach((b, j) => {
        const on = open && j === i;
        b.classList.toggle("is-selected", on);
        b.setAttribute("aria-expanded", String(on));
      });
      if (open) {
        swapDetail(placed[i].job);
        lock();
      } else {
        clearTimeout(settle);
        panelBody.style.height = "";
        unlock();
      }
      panel.classList.toggle("is-open", open);
    });
  });

  // Drag-to-scroll with the mouse. Touch keeps its native scrolling.
  const timeline = section.querySelector(".timeline");
  const wrap = section.querySelector(".timeline-wrap");
  let drag = null;

  // Edge fades tell the viewer there is more to scroll to on that side.
  const updateEdges = () => {
    const max = timeline.scrollWidth - timeline.clientWidth;
    wrap.classList.toggle("has-left", timeline.scrollLeft > 1);
    wrap.classList.toggle("has-right", timeline.scrollLeft < max - 1);
  };
  timeline.addEventListener("scroll", updateEdges, { passive: true });
  window.addEventListener("resize", updateEdges);
  updateEdges();
  timeline.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: timeline.scrollLeft, moved: false };
  });
  timeline.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      timeline.classList.add("is-dragging");
      timeline.setPointerCapture(e.pointerId);
    }
    timeline.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    timeline.classList.remove("is-dragging");
    // Pointer capture retargets the click that ends a drag to the timeline
    // itself, so releasing a drag over a company never opens it.
    drag = null;
  };
  timeline.addEventListener("pointerup", endDrag);
  timeline.addEventListener("pointercancel", endDrag);
  timeline.addEventListener("dragstart", (e) => e.preventDefault());

  // Start at the present: scroll the timeline to its right edge.
  requestAnimationFrame(() => {
    const timeline = section.querySelector(".timeline");
    timeline.scrollLeft = timeline.scrollWidth;
    updateEdges();
  });

  return section;
};
