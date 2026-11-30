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

    it("has a resume link", () => {
      cy.get(".navbar__link--resume")
        .should("have.attr", "href")
        .and("include", "drive.google.com");
    });
  });

  describe("hero", () => {
    it("CTA points to projects", () => {
      cy.get(".hero__cta").should("have.attr", "href", "#Projects").click();
      cy.location("hash").should("eq", "#Projects");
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
      cy.get("#Education .collapse").should("have.length.greaterThan", 0);
    });

    it("expands a course on focus", () => {
      cy.get("#Education .collapse").first().focus();
      cy.get("#Education .collapse").first().find(".collapse__content p").first()
        .should("be.visible");
    });
  });

  describe("career", () => {
    it("lists jobs with role and dates", () => {
      cy.get("#Career .collapse").should("have.length", 5);
      cy.get("#Career .collapse").first().within(() => {
        cy.contains("SIDE");
        cy.contains("Senior QA Tester");
        cy.contains(/[A-Z][a-z]{2}\/\d{4} - Today/);
      });
    });

    it("reveals the description when focused", () => {
      const content = () => cy.get("#Career .collapse").first().find(".collapse__content");
      content().invoke("outerHeight").should("eq", 0);
      cy.get("#Career .collapse").first().focus();
      content().invoke("outerHeight").should("be.greaterThan", 0);
    });
  });

  describe("projects", () => {
    it("shows 3 projects, then all of them with Show More / Show Less", () => {
      cy.get("#Projects .card").should("have.length", 3);
      cy.get("[data-toggle]").should("have.text", "Show More").click();
      cy.get("#Projects .card").should("have.length", 6);
      cy.get("[data-toggle]").should("have.text", "Show Less").click();
      cy.get("#Projects .card").should("have.length", 3);
    });

    it("renders card details and links", () => {
      cy.get("#Projects .card").first().within(() => {
        cy.get(".card__title").should("contain.text", "Angular To-Do");
        cy.get(".badge--tag").should("have.length.greaterThan", 0);
        cy.get(".icon-link").should("have.attr", "href").and("include", "github.com");
        cy.get(".card__live").should("have.attr", "href", "https://ygg-todo.web.app/");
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
