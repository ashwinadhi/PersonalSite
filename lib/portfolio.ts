import { contactLinks, journeyTopics, type JourneyTopicId } from "@/lib/site-content"

export type TimelineEntry = {
  id: string
  years: string
  role: string
  context: string
  summary: string
  points: string[]
  tools: string[]
  topics: JourneyTopicId[]
  order: number
}

export type ProjectEntry = {
  id: string
  name: string
  description: string
  problem: string
  technologies: string[]
  href: string
  image: string
  imageAlt: string
  tone: "dark" | "light"
  topics: JourneyTopicId[]
  order: number
}

export type ExperienceInput = Omit<TimelineEntry, "id">
export type ProjectInput = Omit<ProjectEntry, "id">

const topicIds = new Set<string>(journeyTopics.map((topic) => topic.id))

export const starterExperience: ExperienceInput[] = [
  {
    years: "Dec 2024 - Present",
    role: "Associate QA Engineer",
    context: "Dish Media Network",
    summary: "",
    points: [
      "Developed and maintained automated test scripts using Selenium and Cypress",
      "Performed API testing using Postman and Python requests library",
      "Collaborated with developers to identify and resolve issues early in the development cycle",
    ],
    tools: ["Selenium", "Cypress", "Postman", "Python"],
    topics: ["overview", "api", "automation", "agile"],
    order: 0,
  },
  {
    years: "March 2023 - Dec 2023",
    role: "Software QA",
    context: "Cerotid Inc.",
    summary: "",
    points: [
      "Executed manual test cases for web applications",
      "Documented and reported bugs using JIRA",
      "Assisted in creating test documentation including test plans and test cases",
    ],
    tools: ["JIRA"],
    topics: ["overview", "manual", "agile"],
    order: 1,
  },
  {
    years: "Jan 2022 - Feb 2024",
    role: "Senior Consultant Team Manager",
    context: "Cerotid Inc.",
    summary: "",
    points: [
      "Led a team of 20+ consultants, driving strategic initiatives and enhancing team performance through mentorship, training, and process optimization.",
      "Successfully managed consulting projects, ensuring on-time delivery, client satisfaction, and measurable business impact across industries such as Health Sector and IT Consulting Firm.",
      "Implemented data-driven strategies that improved efficiency by 75%, optimized workflows, and enhanced client ROI through analytics and performance tracking.",
    ],
    tools: [],
    topics: ["overview"],
    order: 2,
  },
]

export const starterProjects: ProjectInput[] = [
  {
    name: "E-commerce Test Automation Framework",
    description:
      "Developed a comprehensive test automation framework for an e-commerce platform using Selenium and JavaScript.",
    problem: "",
    technologies: ["Selenium", "JavaScript", "Jenkins"],
    href: contactLinks.projects,
    image: "/images/project-auto.jpg",
    imageAlt: "A laptop on a wooden desk with code on the screen",
    tone: "dark",
    topics: ["automation"],
    order: 0,
  },
  {
    name: "API Testing Suite",
    description: "Created an automated API testing suite using Postman and Newman for a financial services application.",
    problem: "",
    technologies: ["Postman", "Newman", "GitHub Actions"],
    href: contactLinks.projects,
    image: "/images/project-api.jpg",
    imageAlt: "A laptop and notebook arranged on a work desk",
    tone: "light",
    topics: ["api"],
    order: 1,
  },
]

function textList(value: unknown) {
  if (!Array.isArray(value)) return []
  return value.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean)
}

function topicList(value: unknown): JourneyTopicId[] {
  return textList(value).filter((item): item is JourneyTopicId => topicIds.has(item))
}

export function mapExperience(
  id: string,
  data: {
    years?: unknown
    role?: unknown
    context?: unknown
    summary?: unknown
    points?: unknown
    tools?: unknown
    topics?: unknown
    order?: unknown
  },
): TimelineEntry {
  const topics = topicList(data.topics)
  return {
    id,
    years: typeof data.years === "string" ? data.years : "",
    role: typeof data.role === "string" ? data.role : "",
    context: typeof data.context === "string" ? data.context : "",
    summary: typeof data.summary === "string" ? data.summary : "",
    points: textList(data.points),
    tools: textList(data.tools),
    topics: topics.length ? topics : ["overview"],
    order: typeof data.order === "number" ? data.order : 0,
  }
}

export function mapProject(
  id: string,
  data: {
    name?: unknown
    description?: unknown
    problem?: unknown
    technologies?: unknown
    href?: unknown
    image?: unknown
    imageAlt?: unknown
    tone?: unknown
    topics?: unknown
    order?: unknown
  },
  index: number,
): ProjectEntry {
  const tone = data.tone === "light" || data.tone === "dark" ? data.tone : index % 2 === 0 ? "dark" : "light"
  return {
    id,
    name: typeof data.name === "string" ? data.name : "",
    description: typeof data.description === "string" ? data.description : "",
    problem: typeof data.problem === "string" ? data.problem : "",
    technologies: textList(data.technologies),
    href: typeof data.href === "string" ? data.href : "",
    image: typeof data.image === "string" && data.image ? data.image : "/images/project-auto.jpg",
    imageAlt: typeof data.imageAlt === "string" && data.imageAlt ? data.imageAlt : "Project image",
    tone,
    topics: topicList(data.topics),
    order: typeof data.order === "number" ? data.order : index,
  }
}
