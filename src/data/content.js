// All editable text lives here. Replace the sample details with Tracy's real ones.
export const content = {
  name: "Tracy Maliaka",
  firstName: "Tracy",
  lastName: "Maliaka",
  role: "Data Analyst",
  // To use a real photo: put it in /public and set heroPhoto: "/tracy.jpg". It shows on Home and About.
  heroPhoto: "",
  // Put your CV in /public as Tracy-Maliaka-CV.pdf, then set cvFile to that name.
  cvFile: "",
  tagline: "I turn messy data into clear answers.",
  available: "Available for new projects",
  shortBio:
    "I'm a data analyst who enjoys turning messy spreadsheets and databases into clear answers. I work with SQL, Python, Power BI and Excel to help teams see what is happening and decide what to do next.",
  fullBio: [
    "I'm a data analyst who enjoys turning messy spreadsheets and databases into clear answers. I work with SQL, Python, Power BI and Excel to help teams see what is happening and decide what to do next.",
    "I care about clean data, honest charts and short write-ups that people actually read. Whether it is a monthly dashboard or a one-off investigation, I aim to leave the team with something they can reuse.",
  ],
  facts: [
    { label: "Focus", value: "Business & product analytics" },
    { label: "Tools", value: "SQL, Python, Power BI, Excel" },
    { label: "Based in", value: "Douala, Cameroon" },
    { label: "Languages", value: "English and French, bilingual" },
  ],
  skills: [
    { name: "SQL", percent: 90, group: "Analysis", level: "Advanced", note: "Joins, window functions, CTEs and query tuning." },
    { name: "Python", percent: 85, group: "Analysis", level: "Advanced", note: "pandas, NumPy and matplotlib for analysis." },
    { name: "Power BI", percent: 88, group: "Visualization", level: "Advanced", note: "Data models, DAX and interactive dashboards." },
    { name: "Excel", percent: 90, group: "Analysis", level: "Advanced", note: "Pivot tables, Power Query and clean models." },
    { name: "Tableau", percent: 65, group: "Visualization", level: "Intermediate", note: "Visual exploration and shareable views." },
    { name: "Statistics", percent: 70, group: "Analysis", level: "Intermediate", note: "Hypothesis tests, regression and A/B tests." },
    { name: "Data cleaning", percent: 88, group: "Analysis", level: "Advanced", note: "Validation, deduplication and documentation." },
    { name: "Storytelling", percent: 85, group: "Communication", level: "Advanced", note: "One-page briefs for non-technical readers." },
  ],
  // Remove "sample: true" once a project is real. Until then the page says it is a sample.
  projects: [
    {
      title: "Sales Performance Dashboard",
      tag: "Power BI",
      sample: true,
      chart: "bar",
      chartTitle: "Revenue by month, in thousands",
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      summary: "Combined three regional sales files into one model and a dashboard that shows revenue, margin and trends.",
      result: "Cut weekly reporting time from 4 hours to 20 minutes.",
      data: [34, 52, 41, 68, 59, 80],
    },
    {
      title: "Customer Churn Analysis",
      tag: "Python",
      sample: true,
      chart: "line",
      chartTitle: "Customers still subscribed, in percent",
      labels: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6", "Month 7"],
      summary: "Explored subscription data to find which behaviours come before a customer cancels.",
      result: "Flagged a high-risk segment that made up 60% of churn.",
      data: [70, 64, 66, 52, 48, 36, 30],
    },
    {
      title: "Survey Insights Report",
      tag: "SQL + Excel",
      sample: true,
      chart: "parts",
      chartTitle: "How people answered. One dot is one percent",
      labels: ["Satisfied", "Neutral", "Unsatisfied"],
      summary: "Cleaned and analysed 2,000 survey responses and wrote a short brief for leadership.",
      result: "Three recommendations adopted in the next quarter plan.",
      data: [45, 30, 25],
    },
  ],
  // The same here: remove "sample: true" once the entry is real.
  experience: [
    {
      kind: "Experience",
      sample: true,
      title: "Data Analyst",
      place: "Company Name",
      period: "2023 to now",
      points: [
        "Build and maintain dashboards used by sales and operations teams.",
        "Write SQL and Python to automate recurring reports.",
        "Present findings in short briefs to non-technical stakeholders.",
      ],
    },
    {
      kind: "Experience",
      sample: true,
      title: "Junior Data Analyst",
      place: "Company Name",
      period: "2021 to 2023",
      points: [
        "Cleaned and validated data from several source systems.",
        "Supported monthly reporting and ad-hoc analysis requests.",
      ],
    },
    {
      kind: "Education",
      sample: true,
      title: "BSc in Statistics (or related)",
      place: "University Name",
      period: "2017 to 2021",
      points: ["Coursework in statistics, databases and data visualisation."],
    },
  ],
  services: [
    { title: "Dashboards", text: "Interactive Power BI or Tableau dashboards built around the questions your team asks." },
    { title: "Data preparation", text: "Cleaning, joining and documenting messy data so it is ready to use." },
    { title: "Analysis", text: "Exploratory and statistical analysis to answer a specific business question." },
    { title: "Insight briefs", text: "Short written summaries with charts and clear next steps." },
  ],
  contact: {
    email: "tracy@example.com",
    location: "Douala, Cameroon",
    // Links that still say "your-profile" or "your-username" stay hidden until you fill them in.
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/your-profile" },
      { label: "GitHub", href: "https://github.com/your-username" },
    ],
  },
};

export const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/services", "Services"],
  ["/contact", "Contact"],
];

/** A file from /public, whether the site runs at the top of a domain or in a folder. */
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");

/** Only links that have been filled in. */
export const socialLinks = content.contact.links.filter((l) => l.href && !/your-(profile|username)/.test(l.href));
