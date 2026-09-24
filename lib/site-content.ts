export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "QA Journey" },
  { id: "projects", label: "Projects" },
  { id: "travel", label: "Travel" },
  { id: "notes", label: "Blog" },
  { id: "contact", label: "Contact" },
] as const

export type SectionId = (typeof navItems)[number]["id"]

export const contactLinks = {
  email: "adhikariashwin965@gmail.com",
  linkedin: "https://www.linkedin.com/in/ashwin-adhikari-9066b8182/",
  github: "https://github.com/ashwinadhi?tab=repositories",
  projects: "https://github.com/ashwinadhi",
}

export const journeyTopics = [
  {
    id: "overview",
    label: "Overview",
    title: "Professional Timeline",
    body: "Software Quality Assurance professional with experience in manual and automation testing of web applications, fintech platforms, and data-driven applications. Skilled in functional, regression, integration, API, database, and UI testing, with hands-on experience in Playwright with Python, SQL, and Jenkins CI/CD. Experienced in designing test scenarios, validating complex business rules and data, identifying and documenting defects, and collaborating with development teams to deliver reliable, high-quality software.",
  },
  {
    id: "manual",
    label: "Manual Testing",
    title: "Manual Testing",
    body: "At Cerotid Inc. I tested web applications directly: executing test cases, writing test plans, and reporting defects in JIRA.",
  },
  {
    id: "api",
    label: "API Testing",
    title: "API Testing",
    body: "API testing is part of my current work at Dish Media Network, using Postman and Python’s requests library. I also built an automated API suite with Postman and Newman.",
  },
  {
    id: "automation",
    label: "Automation",
    title: "Automation",
    body: "I develop and maintain automated test scripts with Selenium and Cypress, including a Selenium and JavaScript framework for an e-commerce platform.",
  },
  {
    id: "database",
    label: "Database Testing",
    title: "Database Testing",
    body: "SQL is part of my toolkit for checking the data an application stores and returns. I use it alongside manual, API, and automation testing rather than as a separate role.",
  },
  {
    id: "agile",
    label: "Agile & CI/CD",
    title: "Agile & CI/CD",
    body: "I work in Agile teams, track defects in JIRA, and connect testing to delivery with Jenkins and GitHub Actions.",
  },
] as const

export type JourneyTopicId = (typeof journeyTopics)[number]["id"]

export const toolCards: { topic: JourneyTopicId; title: string; text: string }[] = [
  {
    topic: "manual",
    title: "Manual Testing",
    text: "Test plans, test cases, and bug reporting.",
  },
  {
    topic: "api",
    title: "API Testing",
    text: "Postman, Newman, and Python requests.",
  },
  {
    topic: "automation",
    title: "Automation",
    text: "Selenium, Cypress, and JavaScript.",
  },
  {
    topic: "database",
    title: "Database",
    text: "SQL for checking data behind the product.",
  },
  {
    topic: "agile",
    title: "CI/CD & Agile",
    text: "JIRA, Git, Jenkins, and GitHub Actions.",
  },
]

export const testingTypes = [
  "Manual Testing",
  "API Testing",
  "Automation Testing",
  "Performance Testing",
  "Android Testing",
]

export const toolNames = [
  "Selenium",
  "Cypress",
  "JavaScript",
  "Postman",
  "Newman",
  "Python",
  "SQL",
  "JIRA",
  "Git",
  "Jenkins",
  "GitHub Actions",
  "Agile",
  "CI/CD",
]

export const quickFacts = [
  "Manual testing",
  "API testing with Postman",
  "Selenium & Cypress",
  "SQL",
  "JIRA",
  "Agile & CI/CD",
]

export const travelFrames = [
  {
    src: "/images/travel-lake.jpg",
    alt: "Turquoise alpine lake with wooden boats and steep peaks around it",
    title: "Still water",
    caption: "Quiet, cold, and clear.",
  },
  {
    src: "/images/travel-road.jpg",
    alt: "A van on an open road leading toward distant mountains",
    title: "The long road",
    caption: "Somewhere further on.",
  },
  {
    src: "/images/travel-ridge.jpg",
    alt: "Sunlight breaking over a forested mountain ridge",
    title: "First light",
    caption: "Ridges before the day fills in.",
  },
  {
    src: "/images/travel-peak.jpg",
    alt: "Stars above a dark mountain silhouette",
    title: "After dark",
    caption: "Peaks under a clear sky.",
  },
]

export const notes: {
  category: string
  title: string
  description: string
  topic: JourneyTopicId
  image: string
  imageAlt: string
}[] = [
  {
    category: "API",
    title: "API testing with Postman",
    description:
      "Postman, Newman, and Python requests — including an automated suite for a financial services application.",
    topic: "api",
    image: "/images/project-api.jpg",
    imageAlt: "A laptop and notebook arranged on a work desk",
  },
  {
    category: "Automation",
    title: "Selenium and Cypress in practice",
    description:
      "Automated scripts I develop and maintain, plus a Selenium and JavaScript framework for an e-commerce platform.",
    topic: "automation",
    image: "/images/project-auto.jpg",
    imageAlt: "A laptop on a wooden desk with code on the screen",
  },
  {
    category: "QA",
    title: "Bugs, plans, and JIRA",
    description:
      "Manual test cases, test plans, and defect reporting from my Software QA work at Cerotid Inc.",
    topic: "manual",
    image: "/images/travel-ridge.jpg",
    imageAlt: "Sunlight breaking over a forested mountain ridge",
  },
  {
    category: "Journey",
    title: "From manual testing to automation",
    description:
      "How the work has moved from executing tests by hand to automation, APIs, and raising issues earlier with developers.",
    topic: "overview",
    image: "/images/journey.jpg",
    imageAlt: "Snow-covered peaks rising above a mountain lake",
  },
]
