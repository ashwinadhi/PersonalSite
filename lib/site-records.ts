import { journeyTopics, notes, quickFacts, travelFrames, type JourneyTopicId } from "@/lib/site-content"

export type JourneyTopicContent = {
  id: JourneyTopicId
  label: string
  title: string
  body: string
  order: number
}

export const defaultJourneyTopics: JourneyTopicContent[] = journeyTopics.map((topic, order) => ({
  id: topic.id,
  label: topic.label,
  title: topic.title,
  body: topic.body,
  order,
}))

export type AboutContent = {
  image: string
  imageAlt: string
  caption: string
  paragraphs: string[]
  themes: { title: string; text: string }[]
  facts: string[]
  signoff: string
}

export type SiteCopy = {
  travelTitle: string
  travelLead: string
  travelBody: string
  travelSignoff: string
  notesTitle: string
  notesIntro: string
  heroImage: string
  contactImage: string
  journeyImage: string
  logoImage: string
}

export type PlaceEntry = {
  id: string
  image: string
  imageAlt: string
  title: string
  caption: string
  order: number
}

export type NoteEntry = {
  id: string
  category: string
  title: string
  description: string
  topic: JourneyTopicId
  image: string
  imageAlt: string
  order: number
}

export type InboxMessage = {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
  isRead: boolean
}

export type PlaceInput = Omit<PlaceEntry, "id">
export type NoteInput = Omit<NoteEntry, "id">

export const defaultAbout: AboutContent = {
  image: "/images/journey.jpg",
  imageAlt: "Snow-covered peaks rising above a mountain lake",
  caption: "Good code. Better views.",
  paragraphs: [
    "With 2 years of experience in software quality assurance, I've developed a keen eye for detail and a passion for delivering high-quality software products. My expertise spans both manual and automated testing, with a focus on creating efficient and effective test strategies.",
    "I believe in the power of continuous learning and staying updated with the latest testing methodologies and tools. My goal is to contribute to the development of robust, user-friendly software that exceeds client expectations.",
    "When I'm not testing, I go looking for new places — collecting stories, not just pictures.",
  ],
  themes: [
    { title: "Quality assurance", text: "Manual and automated testing" },
    { title: "Travel & explore", text: "New places, same curiosity" },
    { title: "Learn & grow", text: "Methods, tools, and practice" },
  ],
  facts: [...quickFacts],
  signoff: "Better systems.\nBigger horizons.",
}

export const defaultCopy: SiteCopy = {
  travelTitle: "Places I've Explored",
  travelLead: "New places. Different cultures. Same me.",
  travelBody: "Mountains, roads, and unfamiliar light — the other half of the same curiosity I bring to testing.",
  travelSignoff: "Collecting moments,\nnot things.",
  notesTitle: "From My Desk & Journey",
  notesIntro:
    "Notes drawn from the testing work already on this site — API suites, automation, JIRA, and the path from manual testing forward.",
  heroImage: "/images/hero.jpg",
  contactImage: "/images/contact.jpg",
  journeyImage: "/images/journey.jpg",
  logoImage: "",
}

export const defaultPlaces: PlaceInput[] = travelFrames.map((frame, order) => ({
  image: frame.src,
  imageAlt: frame.alt,
  title: frame.title,
  caption: frame.caption,
  order,
}))

export const defaultNotes: NoteInput[] = notes.map((note, order) => ({
  category: note.category,
  title: note.title,
  description: note.description,
  topic: note.topic,
  image: note.image,
  imageAlt: note.imageAlt,
  order,
}))
