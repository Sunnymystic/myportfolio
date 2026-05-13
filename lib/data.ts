export const profile = {
  name: "Sunny Dogra",
  initials: "SD",
  title: "Product Owner",
  tagline: "Travel & Media Domain Expert · Bridging Business & Technology",
  yearsExperience: 12,
  location: "India",
  email: "sunnydograindia@gmail.com",
  phone: "+91 95824 00091",
  summary:
    "Seasoned Product Owner with 12+ years across Travel, Airlines, GDS and Print Media. I translate complex business needs into delivered software — from legacy mainframe modernization to GenAI-driven discovery.",
  longSummary:
    "I help organizations turn ambiguous business problems into shippable products. My playbook spans Airline Reservation Systems (ARS), Passenger Service Systems (PSS), Global Distribution Systems (GDS) and modern Print Media platforms. I run lean Agile cadences, write the user stories teams want to pick up, and bring data — SQL, Python, Tableau, Power BI — into every roadmap call. Lately I've been using GenAI and prompt engineering to extract requirements and business logic from legacy code that no one else can read.",
};

export const skills = [
  {
    group: "Business Analysis & Product Delivery",
    items: [
      "Requirement elicitation",
      "Use case development",
      "Functional SME support",
      "Roadmap contribution",
      "Strategic decision-making",
      "Business value delivery",
    ],
  },
  {
    group: "Agile & Stakeholder Management",
    items: [
      "Agile / Scrum",
      "SAFe 6",
      "Stakeholder management",
      "Change management",
      "Impact analysis",
      "Cross-functional collaboration",
    ],
  },
  {
    group: "Data & Analytics",
    items: [
      "Advanced SQL",
      "Python",
      "Tableau",
      "Power BI",
      "Data modeling",
      "Advanced MS Excel",
    ],
  },
  {
    group: "Quality & Delivery Assurance",
    items: [
      "Test strategy",
      "Defect analysis",
      "Requirement validation",
      "End-to-end SDLC",
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      "Jira",
      "Trello",
      "SOAP UI",
      "DB Visualizer",
      "MS Teams",
      "Confluence",
    ],
  },
  {
    group: "Domain",
    items: [
      "Airline Reservation Systems (ARS)",
      "Passenger Service Systems (PSS)",
      "Global Distribution Systems (GDS)",
      "Amadeus APIs",
      "TPF / zTPF",
      "Print Media",
    ],
  },
];

export const marqueeTags = [
  "Product Ownership",
  "SAFe 6",
  "Amadeus",
  "TPF",
  "Airline Reservation",
  "Passenger Service",
  "GDS",
  "GenAI Discovery",
  "Prompt Engineering",
  "SOAP UI",
  "SQL",
  "Python",
  "Tableau",
  "Power BI",
  "Agile",
  "Stakeholder Mgmt",
  "Roadmapping",
  "User Stories",
  "Print Media",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  start: string;
  end: string;
  domain: string;
  location?: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Capgemini Engineering",
    role: "Senior Professional I — Product Owner / Engineer",
    period: "Jul 2021 — Present",
    start: "2021",
    end: "Present",
    domain: "Print Media",
    highlights: [
      "Modernizing legacy applications using GenAI and prompt engineering (Copilot, ChatGPT) to extract requirements and business logic from code lacking in-house expertise.",
      "Owning end-to-end discovery — gathering data for business expansion, identifying opportunities, and converting big features into well-groomed user stories.",
      "Authoring functional documentation and KT material; running training sessions for business and support teams.",
      "Coordinating across departments to produce clean, validated requirements and recommend process improvements.",
      "Building reports, dashboards, and visualizations to keep stakeholders close to live business performance.",
    ],
    stack: [
      "SOAP UI",
      "Jira",
      "Trello",
      "MS Teams",
      "DB Visualizer",
      "Copilot",
      "ChatGPT",
    ],
  },
  {
    company: "Resbird Technologies (Amadeus India)",
    role: "Business Analyst — Ecommerce",
    period: "Nov 2019 — Jul 2021",
    start: "2019",
    end: "2021",
    domain: "Travel · Airlines · GDS",
    highlights: [
      "Supported online travel agencies with technical and functional knowledge across the Amadeus product suite and APIs.",
      "Owned requirement gathering: client interfacing, scope analysis, and finalization through user stories.",
      "Provided business and systems analysis support across the project lifecycle and ran functional test cycles.",
      "Reviewed existing customer systems and recommended Amadeus-based solutions tailored to their flows.",
    ],
    stack: ["Amadeus APIs", "SOAP UI", "Jira", "Trello", "MS Office"],
  },
  {
    company: "Mphasis Limited",
    role: "Senior Software Engineer — Mainframe (TPF)",
    period: "Mar 2017 — Nov 2019",
    start: "2017",
    end: "2019",
    domain: "Travel · Airlines · PSS",
    highlights: [
      "Worked on Passenger Service System projects: migrations, system upgrades, and issue resolution.",
      "Supported the SHARES PSS Ticketing team — defect management and enhancements on the mainframe stack.",
      "Owned project planning, client communication, and authored technical and business design documents.",
      "Hands-on coding, testing, and pre-production rollouts — including code reviews and implementation planning.",
    ],
    stack: ["TPF", "C", "SPM", "TPFDF", "Assembly"],
  },
  {
    company: "IBM India Pvt. Ltd.",
    role: "Senior Software Engineer — Mainframe (TPF)",
    period: "Jun 2016 — Mar 2017",
    start: "2016",
    end: "2017",
    domain: "Travel · Airlines",
    highlights: [
      "On the development team for Airlines Reservation Systems.",
      "Requirements gathering, project planning, coding, testing, and implementation across the SDLC.",
    ],
    stack: ["TPF", "C", "SPM", "TPFDF", "Assembly"],
  },
  {
    company: "Interglobe Technologies",
    role: "Senior Software Engineer — Mainframe (TPF)",
    period: "Aug 2013 — May 2016",
    start: "2013",
    end: "2016",
    domain: "Travel · Airlines",
    highlights: [
      "Code migration and system upgrades for Airlines Reservation Systems.",
      "Started a career-long focus on mission-critical airline platforms.",
    ],
    stack: ["TPF", "C", "SPM", "TPFDF", "Assembly"],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology, Computer Science",
    school: "Lingayas University",
    score: "76%",
  },
  {
    degree: "HSC — C.B.S.E",
    school: "C.B.S.E",
    year: "2013",
    score: "80%",
  },
  {
    degree: "SSC — C.B.S.E",
    school: "C.B.S.E",
    year: "2011",
    score: "87.6%",
  },
];

export const awards = [
  {
    title: "Certified SAFe® 6 Product Owner / Product Manager",
    type: "Certification",
  },
  {
    title: "Outstanding Contribution in Delivery Award",
    type: "Award",
  },
  {
    title: "Amadeus Basic & Ticketing Functionality Certifications",
    type: "Certification",
  },
  {
    title: "SOAP UI & SOAP Web Services Training",
    type: "Training",
  },
  {
    title: "Certified Data Scientist — Jigsaw Academy",
    type: "Certification",
  },
  {
    title: "Best Project Team Award — Delta zTPF Migration",
    type: "Award",
  },
  {
    title: "Mphasis Summit Individual Award",
    type: "Award",
  },
];

export const stats = [
  { value: "12+", label: "Years of experience" },
  { value: "5", label: "Enterprise employers" },
  { value: "3", label: "Domains mastered" },
  { value: "∞", label: "Stories shipped" },
];
