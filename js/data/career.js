const imgs = {
  Concentrix: "assets/career/concentrix.jpg",
  ACSPro: "assets/career/acs-pro.jpg",
  SIDE: "assets/career/side.jpg",
  IdeaMaker: "assets/career/ideamaker.jpg",
  PAK: "assets/career/pak.jpeg",
};

export const career = [
  {
    Place: "SIDE",
    Role: "Senior QA Tester",
    Description: [
      "Test multiple AAA titles across PC, Steam, PlayStation, Xbox, and Nintendo Switch 2.",
      "Use Jira and TestRail to document, track, and manage defects through the full lifecycle.",
      "Execute exploratory, smoke, and regression tests to validate stability and functionality.",
      "Identify game-breaking bugs, reproduction steps, and platform-specific issues under certification standards.",
    ],
    From: new Date("2025-12-02"),
    To: "Today",
    Image: imgs.SIDE,
  },
  {
    Place: "AC Software & ACS Pro",
    Role: "IT Support Analyst",
    Description: [
      "Technical support for Zoho and ManageEngine software.",
      "Assistance with configuration and customization of CRM, ERP, and workflow automation processes.",
      "Support for API integrations and troubleshooting connectivity issues for corporate systems.",
      "Application log analysis and system performance optimization.",
    ],
    From: new Date("2024-06-10"),
    To: new Date("2025-07-02"),
    Image: imgs.ACSPro,
  },
  {
    Place: "Concentrix",
    Role: "IT Support Analyst",
    Description: [
      "Tier 1/2 technical support for critical banking systems and applications.",
      "Incident management and coordination with cross-functional teams.",
      "Windows Server and Linux infrastructure monitoring.",
    ],
    From: new Date("2023-02-01"),
    To: new Date("2024-02-20"),
    Image: imgs.Concentrix,
  },
  {
    Place: "Planned Acts of Kindness",
    Role: "WordPress Developer (Volunteer)",
    Description: [
      "Developed and maintained WordPress sites with custom themes and plugins.",
      "Implemented automated tests using Cypress.",
      "Implemented responsive design and SEO optimization techniques.",
      "Managed version control with Git and implemented automated deployment.",
      "Provided technical mentorship for other volunteer developers.",
    ],
    From: new Date("2022-11-01"),
    To: new Date("2024-02-20"),
    Image: imgs.PAK,
  },
  {
    Place: "Idea Maker",
    Role: "Lead Designer",
    Description: [
      "10 years of experience in UX/UI and visual communication (2012 - 2022), growing into technical leadership.",
      "Led a team of 4 responsible for all company media.",
      "Designed mobile applications reaching 10k+ weekly views and 2M+ downloads.",
      "Consolidated a new company identity that improved external perception with clients.",
    ],
    From: new Date("2020-03-01"),
    To: new Date("2022-10-20"),
    Image: imgs.IdeaMaker,
  },
];
