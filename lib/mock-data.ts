import {
  BadgeCheck,
  Bot,
  BrainCircuit,
  Camera,
  Compass,
  Gamepad2,
  Globe2,
  Leaf,
  Lightbulb,
  Mic2,
  Palette,
  Rocket,
  Sparkles,
  Trophy,
  Users,
  Wand2
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Discover", href: "/feed" },
  { label: "Challenges", href: "/dashboard#challenges" },
  { label: "Community", href: "/community" }
];

export const heroStats = [
  { label: "curiosity XP", value: "18.4k", icon: Sparkles },
  { label: "micro projects", value: "3,200+", icon: Rocket },
  { label: "hidden worlds", value: "96", icon: Globe2 }
];

export const interestCards = [
  {
    id: "filmmaking",
    title: "Wildlife Storytelling",
    category: "Hidden World",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    description: "Turn nature, movement, and emotion into short documentary stories.",
    type: "mini documentary",
    progress: 62,
    tags: ["filmmaking", "nature", "storytelling"],
    cta: "Try This",
    xp: 260
  },
  {
    id: "ethical-hacking",
    title: "Ethical Hacking",
    category: "Adjacent Possibility",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    description: "Explore how curious problem solvers protect real people online.",
    type: "future career",
    progress: 35,
    tags: ["technology", "systems", "security"],
    cta: "Try This",
    xp: 320
  },
  {
    id: "sports-analytics",
    title: "Sports Analytics",
    category: "Familiar Interest",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
    description: "Decode plays, momentum, and player decisions with data.",
    type: "day in life",
    progress: 74,
    tags: ["sports", "data", "strategy"],
    cta: "Try This",
    xp: 180
  },
  {
    id: "ai-art",
    title: "AI Art Direction",
    category: "Hidden World",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    description: "Blend taste, prompts, moodboards, and visual experiments.",
    type: "creator story",
    progress: 18,
    tags: ["art", "ai", "design"],
    cta: "Try This",
    xp: 240
  },
  {
    id: "architecture",
    title: "Future Architecture",
    category: "Adjacent Possibility",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    description: "Design spaces that shape how people live, learn, and gather.",
    type: "challenge",
    progress: 48,
    tags: ["design", "math", "cities"],
    cta: "Try This",
    xp: 210
  },
  {
    id: "podcasting",
    title: "Podcast Producer",
    category: "Familiar Interest",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    description: "Shape conversations, sound, research, and audience trust.",
    type: "creator story",
    progress: 56,
    tags: ["audio", "storytelling", "media"],
    cta: "Try This",
    xp: 160
  }
];

export const challenges = [
  {
    id: "dream-room",
    title: "Design a Dream Room",
    difficulty: "Beginner",
    reward: 140,
    minutes: 35,
    icon: Palette,
    intro: "Use mood, function, and personality to design a room that feels like your future self.",
    steps: ["Pick a lifestyle goal", "Sketch zones for focus, play, and rest", "Choose 3 materials", "Write what the room says about you"],
    reflection: "What did your design reveal about how you want to feel every day?"
  },
  {
    id: "mini-doc",
    title: "Shoot a Mini Documentary",
    difficulty: "Medium",
    reward: 260,
    minutes: 60,
    icon: Camera,
    intro: "Tell a two-minute story about a person, place, habit, or small mystery around you.",
    steps: ["Choose a subject", "Capture 5 meaningful shots", "Record a voice note", "Edit a 60-120 second cut"],
    reflection: "Which part of the story made you more curious?"
  },
  {
    id: "podcast-intro",
    title: "Record a Podcast Intro",
    difficulty: "Beginner",
    reward: 120,
    minutes: 25,
    icon: Mic2,
    intro: "Create the opening minute of a show you would actually listen to.",
    steps: ["Name the show", "Write a 5-line hook", "Record with energy", "Add one sound detail"],
    reflection: "What kind of conversations do you naturally want to start?"
  },
  {
    id: "simple-game",
    title: "Build a Simple Game",
    difficulty: "Medium",
    reward: 310,
    minutes: 75,
    icon: Gamepad2,
    intro: "Prototype a tiny rule-based game that teaches timing, tradeoffs, or pattern recognition.",
    steps: ["Pick one mechanic", "Draw the game loop", "Create a playable version", "Ask one friend to test it"],
    reflection: "Did you enjoy designing rules, visuals, story, or feedback the most?"
  }
];

export const onboardingSteps = [
  {
    id: "excites",
    question: "What excites you lately?",
    type: "multi",
    options: ["Making things", "Solving mysteries", "Helping people", "Performing", "Nature", "Money and business", "Tech experiments", "Stories"]
  },
  {
    id: "energizes",
    question: "Which activities give you energy?",
    type: "multi",
    options: ["Designing", "Explaining", "Competing", "Researching", "Building", "Organizing", "Filming", "Debating"]
  },
  {
    id: "content",
    question: "What content do you binge-watch?",
    type: "multi",
    options: ["Science videos", "Creator stories", "Sports breakdowns", "Gaming", "True crime", "Fashion", "Startups", "Travel"]
  },
  {
    id: "life",
    question: "What kind of life do you want to build?",
    type: "single",
    options: ["Creative freedom", "Deep mastery", "Impactful work", "Adventure", "Stable growth", "Leading a team"]
  }
];

export const opportunities = [
  { role: "Junior Climate Storyteller", org: "Earth Lens Youth Lab", mode: "Remote", badge: "Beginner-friendly", deadline: "June cohort", fit: "film + nature" },
  { role: "Student Game Jam", org: "Pixel Forge", mode: "Online weekend", badge: "Team optional", deadline: "48 hours", fit: "games + design" },
  { role: "AI Art Showcase", org: "Future Frames", mode: "Hybrid", badge: "No coding needed", deadline: "Monthly", fit: "visual taste" },
  { role: "Sports Data Sprint", org: "Open Stats Club", mode: "Remote", badge: "Mentor guided", deadline: "2 weeks", fit: "sports + analytics" }
];

export const communities = [
  { name: "Young Filmmakers", members: "12.8k", pulse: "217 projects this week", icon: Camera, accent: "var(--ember)" },
  { name: "Future Designers", members: "9.1k", pulse: "Room redesign challenge live", icon: Palette, accent: "var(--violet)" },
  { name: "Game Builders", members: "7.4k", pulse: "Prototype night on Friday", icon: Gamepad2, accent: "var(--mint)" },
  { name: "Nature Explorers", members: "5.6k", pulse: "Field notes gallery open", icon: Leaf, accent: "var(--gold)" }
];

export const profileStats = [
  { label: "Curiosity level", value: "Level 7", icon: Compass },
  { label: "Projects completed", value: "14", icon: BadgeCheck },
  { label: "Challenge streak", value: "9 days", icon: Trophy },
  { label: "Mentor insights", value: "28", icon: Bot }
];

export const skills = [
  { label: "Storytelling", value: 86, icon: Wand2 },
  { label: "Systems Thinking", value: 72, icon: BrainCircuit },
  { label: "Visual Taste", value: 78, icon: Palette },
  { label: "Community Energy", value: 64, icon: Users },
  { label: "Experimentation", value: 91, icon: Lightbulb }
];

export const testimonials = [
  "roots&wings made careers feel like worlds I could try, not boxes I had to choose.",
  "My daughter started talking about strengths instead of only marks.",
  "The challenges helped me discover I love explaining complex things with visuals."
];
