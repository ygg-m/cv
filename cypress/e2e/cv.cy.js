describe("CV website", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("has the right title and renders every section", () => {
    cy.title().should("eq", "Ygor Goulart | QA Tester");
    cy.get(".navbar").should("be.visible");
    cy.get(".hero__name").should("contain.text", "Ygor Goulart");
    ["Profile", "Education", "Career", "Projects", "Contact"].forEach((id) => {
      cy.get(`#${id}`).should("exist");
    });
    cy.get("footer.footer").should("contain.text", "QA Tester & Developer");
  });

  it("shows no uncaught errors or broken images", () => {
    cy.get("img").each(($img) => {
      cy.wrap($img).scrollIntoView();
      cy.wrap($img).should(($el) => {
        expect($el[0].naturalWidth, `${$el.attr("src")} loaded`).to.be.greaterThan(0);
      });
    });
  });

  describe("navbar", () => {
    it("links to every section", () => {
      const links = {
        Profile: "#Profile",
        Education: "#Education",
        Experiences: "#Career",
        Projects: "#Projects",
        Contact: "#Contact",
      };
      Object.entries(links).forEach(([label, href]) => {
        cy.contains(".navbar__link", label).should("have.attr", "href", href);
      });
    });

    it("navigates to a section when clicked", () => {
      cy.contains(".navbar__link", "Contact").click();
      cy.location("hash").should("eq", "#Contact");
      cy.get("#Contact").should("be.visible");
    });

    it("links the resume PDF in the current language", () => {
      cy.get(".navbar__link--resume")
        .should("have.attr", "href", "assets/resume/Ygor-Goulart-CV-en.pdf");
      cy.get("[data-lang-switch]").click();
      cy.get(".navbar__link--resume")
        .should("have.attr", "href", "assets/resume/Ygor-Goulart-CV-pt-BR.pdf");
    });
  });

  describe("hero", () => {
    it("CTA points to projects", () => {
      cy.get(".hero__cta").should("have.attr", "href", "#Projects").click();
      cy.location("hash").should("eq", "#Projects");
    });

    it("name letters can be grabbed and return home", () => {
      cy.get(".hero__name").should("have.attr", "aria-label", "Ygor Goulart");
      cy.get(".hero__letter").first().as("letter")
        .trigger("pointerdown", { pointerId: 1, pageX: 60, pageY: 60, force: true });
      cy.get("@letter").should("have.class", "is-grabbed");
      cy.get("@letter").trigger("pointerup", { pointerId: 1, force: true });
      cy.get("@letter").should("not.have.class", "is-grabbed");
    });
  });

  describe("profile", () => {
    it("shows personal info and skills", () => {
      cy.get("#Profile").within(() => {
        cy.contains("Ygor Goulart");
        cy.contains(/\d+ years/);
        cy.get(".badge--skill").should("have.length.greaterThan", 0);
        cy.get(".profile__photo").should("have.attr", "alt", "Profile Picture");
      });
    });
  });

  describe("education", () => {
    it("lists graduations and courses", () => {
      cy.get("#Education .row--stack").should("have.length.greaterThan", 0);
      cy.get("#Education .tip").should("have.length.greaterThan", 0);
    });

    it("toggles the tooltip on click", () => {
      cy.get("#Education .tip").first().click();
      // Hover/focus also reveal the tooltip, so assert the click-driven state.
      cy.get("#Education .tip").first().should("have.class", "is-open")
        .find(".tip__content p").first().should("be.visible");
      cy.get("#Education .tip").first().click();
      cy.get("#Education .tip").first().should("not.have.class", "is-open");
    });
  });

  describe("career", () => {
    it("is a horizontal timeline ending in a larger Today", () => {
      cy.get("#Career .timeline").then(($t) => {
        expect($t[0].scrollWidth).to.be.greaterThan($t[0].clientWidth);
      });
      cy.get("#Career .timeline__today-label").should("contain.text", "Today");
      cy.get("#Career .timeline__job").should("have.length", 5);
    });

    it("reveals and swaps the details when a company is clicked", () => {
      cy.get("#Career .timeline__detail").should("not.have.class", "is-open");
      cy.get("#Career .timeline__job").contains("SIDE").click({ force: true });
      cy.get("#Career .timeline__detail").should("have.class", "is-open").within(() => {
        cy.contains("SIDE");
        cy.contains("Senior QA Tester");
        cy.contains(/[A-Z][a-z]{2}\/\d{4} - Today/);
      });
      cy.get("#Career .timeline__job").contains("Concentrix").click({ force: true });
      cy.get("#Career .timeline__detail").should("contain.text", "banking systems");
      cy.get("#Career .timeline__job").contains("Concentrix").click({ force: true });
      cy.get("#Career .timeline__detail").should("not.have.class", "is-open");
    });
  });

  describe("projects", () => {
    it("shows the 3 QA projects and no Show More toggle", () => {
      cy.get("#Projects .card").should("have.length", 3);
      cy.get("[data-toggle]").should("not.be.visible");
    });

    it("renders card details and links", () => {
      cy.get("#Projects .card").first().within(() => {
        cy.get(".card__title").should("contain.text", "This CV");
        cy.get(".badge--tag").should("have.length.greaterThan", 0);
        cy.get(".icon-link").should("have.attr", "href").and("include", "github.com");
        cy.get(".card__live").should("have.attr", "href", "https://ygg-m.github.io/cv").and("contain.text", "You're here!");
      });
    });
  });

  describe("contact", () => {
    it("has WhatsApp, GitHub and social links", () => {
      cy.get("#Contact a[href*='whatsapp']").should("exist");
      cy.get("#Contact a[href='https://github.com/ygg-m']").should("exist");
      cy.get("#Contact a[href*='linkedin.com']").should("exist");
      cy.get("#Contact a[href*='instagram.com']").should("exist");
      cy.get("#Contact a[href*='tiktok']").should("not.exist");
    });

    it("copies the email to the clipboard and shows feedback", () => {
      cy.window().then((win) => {
        cy.stub(win.navigator.clipboard, "writeText").as("writeText").resolves();
      });
      cy.get("[data-copy]")
        .should("have.attr", "data-tip", "Copy my email to Clipboard")
        .click()
        .should("have.attr", "data-tip", "Copied!");
      cy.get("@writeText").should("have.been.calledOnceWith", "ygorgm95@gmail.com");
      cy.get("[data-copy]", { timeout: 4000 }).should(
        "have.attr",
        "data-tip",
        "Copy my email to Clipboard"
      );
    });
  });

  describe("language switch", () => {
    it("defaults to English and switches to PT-BR and back", () => {
      cy.get("html").should("have.attr", "lang", "en");
      cy.get("[data-lang-switch]").should("have.attr", "aria-checked", "false");

      cy.get("[data-lang-switch]").click();
      cy.get("[data-lang-switch]").should("have.attr", "aria-checked", "true");
      cy.get("html").should("have.attr", "lang", "pt-BR");
      cy.contains(".navbar__link", "Projetos").should("exist");
      cy.get(".hero__role").should("have.text", "Analista de QA Sênior");

      cy.reload();
      cy.get("html").should("have.attr", "lang", "pt-BR");

      cy.get("[data-lang-switch]").click();
      cy.get(".hero__role").should("have.text", "Senior QA Tester");
    });
  });

  describe("responsive", () => {
    ["iphone-x", [1280, 800]].forEach((vp) => {
      it(`renders sections at ${vp}`, () => {
        Array.isArray(vp) ? cy.viewport(...vp) : cy.viewport(vp);
        cy.get(".hero__name").should("be.visible");
        cy.get("#Projects").scrollIntoView().should("be.visible");
        cy.document().then((doc) => {
          expect(doc.documentElement.scrollWidth).to.be.at.most(
            doc.documentElement.clientWidth + 1
          );
        });
      });
    });
  });
});
