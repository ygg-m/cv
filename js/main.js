import { Career } from "./components/career.js";
import { Contact } from "./components/contact.js";
import { Education } from "./components/education.js";
import { Footer } from "./components/footer.js";
import { Hero } from "./components/hero.js";
import { Navbar } from "./components/navbar.js";
import { Profile } from "./components/profile.js";
import { Project } from "./components/project.js";

document
  .getElementById("app")
  .append(
    Navbar(),
    Hero(),
    Profile(),
    Education(),
    Career(),
    Project(),
    Contact(),
    Footer()
  );
