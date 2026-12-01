import { Career } from "./components/career.js";
import { Contact } from "./components/contact.js";
import { Education } from "./components/education.js";
import { Footer } from "./components/footer.js";
import { Hero } from "./components/hero.js";
import { Navbar } from "./components/navbar.js";
import { Profile } from "./components/profile.js";
import { Project } from "./components/project.js";
import { onLangChange } from "./i18n.js";
import { enablePhysics } from "./ragdoll.js";

const app = document.getElementById("app");

const render = () => {
  const { scrollX, scrollY } = window;
  app.replaceChildren(
    Navbar(),
    Hero(),
    Profile(),
    Education(),
    Career(),
    Project(),
    Contact(),
    Footer()
  );
  window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
  enablePhysics(app);
};

onLangChange(render);
render();
