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
    Role: { en: "Senior QA Tester", pt: "Analista de QA Sênior" },
    Description: [
      { en: "Test multiple AAA titles across PC, Steam, PlayStation, Xbox, and Nintendo Switch 2.", pt: "Teste de diversos títulos AAA em PC, Steam, PlayStation, Xbox e Nintendo Switch 2." },
      { en: "Use Jira and TestRail to document, track, and manage defects through the full lifecycle.", pt: "Uso de Jira e TestRail para documentar, rastrear e gerenciar defeitos em todo o ciclo de vida." },
      { en: "Execute exploratory, smoke, and regression tests to validate stability and functionality.", pt: "Execução de testes exploratórios, smoke e de regressão para validar estabilidade e funcionalidade." },
      { en: "Identify game-breaking bugs, reproduction steps, and platform-specific issues under certification standards.", pt: "Identificação de bugs críticos, passos de reprodução e problemas específicos de plataforma conforme padrões de certificação." },
    ],
    From: new Date("2025-12-02"),
    To: { en: "Today", pt: "Atual" },
    Image: imgs.SIDE,
  },
  {
    Place: "AC Software & ACS Pro",
    Role: { en: "IT Support Analyst", pt: "Analista de Suporte de TI" },
    Description: [
      { en: "Technical support for Zoho and ManageEngine software.", pt: "Suporte técnico para softwares Zoho e ManageEngine." },
      { en: "Assistance with configuration and customization of CRM, ERP, and workflow automation processes.", pt: "Apoio na configuração e personalização de CRM, ERP e processos de automação de fluxo de trabalho." },
      { en: "Support for API integrations and troubleshooting connectivity issues for corporate systems.", pt: "Suporte a integrações via API e resolução de problemas de conectividade em sistemas corporativos." },
      { en: "Application log analysis and system performance optimization.", pt: "Análise de logs de aplicações e otimização de desempenho de sistemas." },
    ],
    From: new Date("2024-06-10"),
    To: new Date("2025-07-02"),
    Image: imgs.ACSPro,
  },
  {
    Place: "Concentrix",
    Role: { en: "IT Support Analyst", pt: "Analista de Suporte de TI" },
    Description: [
      { en: "Tier 1/2 technical support for critical banking systems and applications.", pt: "Suporte técnico N1/N2 para sistemas e aplicações bancárias críticas." },
      { en: "Incident management and coordination with cross-functional teams.", pt: "Gestão de incidentes e coordenação com times multidisciplinares." },
      { en: "Windows Server and Linux infrastructure monitoring.", pt: "Monitoramento de infraestrutura Windows Server e Linux." },
    ],
    From: new Date("2023-02-01"),
    To: new Date("2024-02-20"),
    Image: imgs.Concentrix,
  },
  {
    Place: "Planned Acts of Kindness",
    Role: { en: "WordPress Developer (Volunteer)", pt: "Desenvolvedor WordPress (Voluntário)" },
    Description: [
      { en: "Developed and maintained WordPress sites with custom themes and plugins.", pt: "Desenvolvimento e manutenção de sites WordPress com temas e plugins customizados." },
      { en: "Implemented automated tests using Cypress.", pt: "Implementação de testes automatizados com Cypress." },
      { en: "Implemented responsive design and SEO optimization techniques.", pt: "Implementação de design responsivo e técnicas de otimização de SEO." },
      { en: "Managed version control with Git and implemented automated deployment.", pt: "Controle de versão com Git e implementação de deploy automatizado." },
      { en: "Provided technical mentorship for other volunteer developers.", pt: "Mentoria técnica para outros desenvolvedores voluntários." },
    ],
    From: new Date("2022-11-01"),
    To: new Date("2024-02-20"),
    Image: imgs.PAK,
  },
  {
    Place: "Idea Maker",
    Role: { en: "Lead Designer", pt: "Designer Líder" },
    Description: [
      { en: "10 years of experience in UX/UI and visual communication (2012 - 2022), growing into technical leadership.", pt: "10 anos de experiência em UX/UI e comunicação visual (2012 - 2022), evoluindo para liderança técnica." },
      { en: "Led a team of 4 responsible for all company media.", pt: "Liderança de uma equipe de 4 pessoas responsável por toda a mídia da empresa." },
      { en: "Designed mobile applications reaching 10k+ weekly views and 2M+ downloads.", pt: "Design de aplicativos móveis com mais de 10 mil visualizações semanais e 2 milhões de downloads." },
      { en: "Consolidated a new company identity that improved external perception with clients.", pt: "Consolidação de uma nova identidade da empresa, melhorando a percepção externa junto aos clientes." },
    ],
    From: new Date("2020-03-01"),
    To: new Date("2022-10-20"),
    Image: imgs.IdeaMaker,
  },
];
