export const education = {
  Graduations: [
    {
      Place: "Anhembi Morumbi University",
      Course: { en: "Computer Science", pt: "Ciência da Computação" },
      From: new Date("2024-06-01"),
      To: { en: "Ongoing", pt: "Em andamento" },
      Image: "assets/education/anhembimorumbi.jpg",
    },
    // {
    //   Place: "Anhembi Morumbi University",
    //   Course: "Design",
    //   From: new Date("2014-02-01"),
    //   To: new Date("2018-12-20"),
    //   Image: "assets/education/anhembimorumbi.jpg",
    // },
  ],
  Courses: [
    {
      Place: "Iterasys",
      Course: [
        {
          en: "Quality Assurance (QA) Certification - 2024",
          pt: "Certificação em Quality Assurance (QA) - 2024",
        },
      ],
      Image: "assets/education/iterasys.jpg",
    },
    {
      Place: { en: "Self Taught", pt: "Autodidata" },
      Course: ["TypeScript", "NodeJs", "TailwindCSS", "Git", "GitHub"],
      Image: "assets/education/selftaught.jpg",
    },
    {
      Place: "Udemy",
      Course: ["HTML5 / CSS3", "JavaScript", "Node.JS", "React"],
      Image: "assets/education/udemy.jpg",
    },
    {
      Place: "Curso em Vídeo",
      Course: ["HTML5 / CSS3", "JavaScript"],
      Image: "assets/education/cursoemvideo.webp",
    },
    {
      Place: "Scrimba",
      Course: ["Clean Code"],
      Image: "assets/education/scrimba.png",
    },
  ],
};
