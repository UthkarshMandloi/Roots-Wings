"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  Bot,
  Camera,
  Check,
  ChevronRight,
  CircleUserRound,
  Compass,
  Flame,
  Globe2,
  GraduationCap,
  Heart,
  Home,
  Layers3,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Mic2,
  Play,
  Plus,
  Rocket,
  Search,
  Send,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Upload,
  Users,
  Wand2,
  X,
  Zap
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  challenges,
  communities,
  heroStats,
  interestCards,
  navItems,
  onboardingSteps,
  opportunities,
  profileStats,
  skills,
  testimonials
} from "@/lib/mock-data";
import { getRecommendations } from "@/lib/recommendations";
import { databaseSchema } from "@/lib/schema";
import { useBuildVerseStore } from "@/store/useBuildVerseStore";
import { Badge, Card } from "@/components/ui/card";
import { Button, LinkButton } from "@/components/ui/button";

type View =
  | "landing"
  | "login"
  | "signup"
  | "onboarding"
  | "dashboard"
  | "feed"
  | "challenge"
  | "profile"
  | "opportunities"
  | "community"
  | "parent";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }
};

function Logo() {
  return (
    <a href="/" className="flex items-center gap-3">
      <span className="grid size-12 place-items-center overflow-hidden rounded-2xl bg-black ring-1 ring-white/15">
        <img src="/roots-wings-logo.svg" alt="" className="h-16 w-16 object-cover" />
      </span>
      <span className="leading-tight">
        <strong className="block text-lg">roots&wings</strong>
        <span className="text-xs text-white/55">find your roots build your wings</span>
      </span>
    </a>
  );
}

function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden rounded-2xl border border-white/15 bg-white/[0.045] p-1 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-xl px-5 py-3 text-sm text-white/72 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="/login" className="text-sm text-white/70 transition hover:text-white">Sign In</a>
          <LinkButton href="/onboarding" className="min-h-11 px-4">Start Exploring</LinkButton>
        </div>
        <button className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <div className="mx-4 mb-4 grid gap-2 rounded-3xl border border-white/12 bg-black/92 p-3 md:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-2xl px-4 py-3 text-white/80 hover:bg-white/10">{item.label}</a>
          ))}
          <LinkButton href="/onboarding" className="w-full">Start Exploring</LinkButton>
        </div>
      ) : null}
    </header>
  );
}

function HeroVisual() {
  const nodes = [
    { label: "Story", x: "12%", y: "18%", color: "var(--ember)" },
    { label: "Design", x: "72%", y: "16%", color: "var(--violet)" },
    { label: "Tech", x: "78%", y: "68%", color: "var(--mint)" },
    { label: "Nature", x: "20%", y: "76%", color: "var(--gold)" },
    { label: "Self", x: "44%", y: "42%", color: "white" }
  ];

  return (
    <Card className="relative min-h-[420px] p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,44,0.22),transparent_58%)]" />
      <div className="relative h-[390px] overflow-hidden rounded-3xl border border-white/10 bg-black/45">
        <div className="absolute inset-6 rounded-full border border-white/10" />
        <div className="absolute inset-16 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-px w-[78%] origin-left -translate-y-1/2 rotate-[27deg] bg-white/10" />
        <div className="absolute left-1/2 top-1/2 h-px w-[78%] origin-left -translate-y-1/2 rotate-[154deg] bg-white/10" />
        {nodes.map((node, index) => (
          <motion.div
            key={node.label}
            className="absolute grid place-items-center rounded-full border border-white/15 bg-black/75 p-3 text-center shadow-2xl"
            style={{ left: node.x, top: node.y, color: node.color }}
            animate={{ y: [0, index % 2 ? 10 : -10, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="grid size-20 place-items-center rounded-full bg-white/[0.06] text-sm font-semibold">{node.label}</span>
          </motion.div>
        ))}
        <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-3xl border border-white/12 bg-black/70 p-4 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-white/60">AI pattern found</span>
            <Badge><Zap size={13} /> 94% curiosity fit</Badge>
          </div>
          <p className="text-lg font-semibold">Roots: storytelling + nature + systems thinking. Wings: documentary science, conservation design, or field research.</p>
        </div>
      </div>
    </Card>
  );
}

function RootsWingsStory() {
  const pillars = [
    {
      title: "Find your roots",
      copy: "Interests, values, energy patterns, personality signals, and the quiet strengths students often miss.",
      icon: Home,
      accent: "var(--mint)"
    },
    {
      title: "Build your wings",
      copy: "Tiny real-world quests, creative projects, opportunities, communities, and roadmaps that help students move.",
      icon: Rocket,
      accent: "var(--ember)"
    },
    {
      title: "Grow your sky",
      copy: "AI mentor insights connect roots to possible futures without pressure, comparison, or one fixed path.",
      icon: Layers3,
      accent: "var(--violet)"
    }
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Card className="grid gap-6 p-5 md:grid-cols-[0.9fr_1.1fr] md:p-7">
        <div className="relative grid min-h-72 place-items-center overflow-hidden rounded-[24px] border border-white/10 bg-black/50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,209,102,0.18),transparent_18rem)]" />
          <img src="/roots-wings-logo.svg" alt="roots&wings logo" className="relative w-full max-w-md object-contain drop-shadow-[0_30px_80px_rgba(255,107,44,0.2)]" />
        </div>
        <div className="grid gap-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/[0.07]" style={{ color: pillar.accent }}>
                  <pillar.icon size={22} />
                </span>
                <div>
                  <h2 className="text-2xl font-semibold">{pillar.title}</h2>
                  <p className="mt-2 leading-7 text-white/58">{pillar.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function LandingPage() {
  return (
    <>
      <TopNav />
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-82px)] w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center lg:text-left">
            <Badge className="border-[var(--ember)]/30 bg-[var(--ember-soft)] text-orange-100"><Sparkles size={14} /> AI-powered self-discovery</Badge>
            <h1 className="mt-7 text-balance text-[clamp(3.2rem,9vw,7.8rem)] font-semibold leading-[0.92]">
              Find your roots. Build your wings.
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/68 lg:mx-0">
              roots&wings helps students discover inner strengths, grow real skills, and take flight toward future worlds through AI-guided exploration quests.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <LinkButton href="/onboarding">Start Exploring <ArrowRight size={18} /></LinkButton>
              <LinkButton href="/feed" variant="secondary">Take Discovery Journey <Play size={18} /></LinkButton>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl px-4 py-3">
                  <stat.icon className="mb-2 text-[var(--ember)]" size={18} />
                  <strong className="block text-2xl">{stat.value}</strong>
                  <span className="text-xs text-white/50">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <HeroVisual />
        </section>
        <RootsWingsStory />
        <FeatureShowcase />
        <ExploreFuture />
        <Testimonials />
        <Footer />
      </main>
      <AIMentor />
    </>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center">
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-5 text-balance text-[clamp(2.2rem,5vw,4.8rem)] font-semibold leading-tight">{title}</h2>
      {copy ? <p className="mt-4 text-lg leading-8 text-white/62">{copy}</p> : null}
    </motion.div>
  );
}

function FeatureShowcase() {
  const features = [
    { title: "Discovery feed", copy: "Familiar interests, adjacent possibilities, and hidden worlds curated by behavior.", icon: Compass },
    { title: "Try This quests", copy: "Micro challenges that reward experimentation, courage, and reflection.", icon: Rocket },
    { title: "AI mentor", copy: "Supportive guidance that turns curiosity signals into next steps.", icon: Bot },
    { title: "Identity portfolio", copy: "Projects, badges, skills, saved worlds, and a growth timeline.", icon: CircleUserRound }
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Ecosystem" title="Your roots reveal identity. Your wings turn it into motion." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <motion.div key={feature.title} {...fadeUp} transition={{ delay: index * 0.06, duration: 0.6 }}>
            <Card className="h-full p-6">
              <feature.icon className="mb-8 text-[var(--ember)]" size={30} />
              <h3 className="text-2xl font-semibold">{feature.title}</h3>
              <p className="mt-4 leading-7 text-white/58">{feature.copy}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ExploreFuture() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Explore Your Future" title="Try tiny versions of real worlds before you choose one." copy="Students earn XP for discovering roots, building wings, reflecting, saving, and sharing. The signal is not perfection. The signal is energy." />
      <div className="grid gap-5 lg:grid-cols-3">
        {interestCards.slice(0, 3).map((card, index) => (
          <DiscoveryCard key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Signal" title="Students should feel seen, not sorted." />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((quote, index) => (
          <Card key={quote} className="p-6">
            <div className="mb-5 flex gap-1 text-[var(--gold)]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
            <p className="text-lg leading-8 text-white/76">"{quote}"</p>
            <p className="mt-6 text-sm text-white/44">roots&wings pilot voice {index + 1}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="max-w-xl text-sm leading-6 text-white/48">There are many ways to build a meaningful life. roots&wings helps students find their roots and build their wings.</p>
      </div>
    </footer>
  );
}

function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/12 bg-white/[0.04] shadow-2xl backdrop-blur-2xl lg:grid lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hidden bg-[radial-gradient(circle_at_40%_30%,rgba(255,107,44,0.36),transparent_34rem)] p-8 lg:block">
          <Logo />
          <div className="mt-20">
            <Badge><Shield size={14} /> safe exploration space</Badge>
            <h1 className="mt-6 text-5xl font-semibold leading-tight">{isSignup ? "Create your discovery identity." : "Welcome back, explorer."}</h1>
            <p className="mt-5 leading-8 text-white/62">Sign in to continue your feed, AI mentor insights, challenges, portfolio, and opportunities.</p>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <div className="lg:hidden"><Logo /></div>
          <h2 className="mt-8 text-3xl font-semibold lg:mt-0">{isSignup ? "Start roots&wings" : "Sign in"}</h2>
          <p className="mt-2 text-white/54">{isSignup ? "Choose a role and begin onboarding." : "Continue your journey."}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <RolePill role="student" label="Student" icon={GraduationCap} />
            <RolePill role="parent" label="Parent" icon={Users} />
          </div>
          <div className="mt-6 grid gap-4">
            {isSignup ? <Input icon={CircleUserRound} placeholder="Your name" /> : null}
            <Input icon={Mail} placeholder="Email address" />
            <Input icon={Lock} placeholder="Password" type="password" />
          </div>
          <LinkButton href={isSignup ? "/onboarding" : "/dashboard"} className="mt-6 w-full">{isSignup ? "Create account" : "Enter roots&wings"} <ArrowRight size={18} /></LinkButton>
          <Button variant="secondary" className="mt-3 w-full"><Globe2 size={18} /> Continue with Google</Button>
          <p className="mt-6 text-center text-sm text-white/48">
            {isSignup ? "Already have an account?" : "New here?"} <a className="text-white" href={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create account"}</a>
          </p>
        </div>
      </div>
    </main>
  );
}

function RolePill({ role, label, icon: Icon }: { role: "student" | "parent"; label: string; icon: typeof Users }) {
  const current = useBuildVerseStore((state) => state.role);
  const setRole = useBuildVerseStore((state) => state.setRole);
  const active = current === role;
  return (
    <button onClick={() => setRole(role)} className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${active ? "border-[var(--ember)] bg-[var(--ember-soft)]" : "border-white/12 bg-white/[0.04] hover:bg-white/[0.08]"}`}>
      <Icon size={20} />
      <span className="font-semibold">{label}</span>
      {active ? <Check className="ml-auto text-[var(--ember)]" size={18} /> : null}
    </button>
  );
}

function Input({ icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: typeof Mail }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/12 bg-black/30 px-4 py-3 focus-within:border-[var(--ember)]">
      <Icon size={18} className="text-white/45" />
      <input className="w-full bg-transparent text-white outline-none placeholder:text-white/35" {...props} />
    </label>
  );
}

function OnboardingPage() {
  const [step, setStep] = useState(0);
  const answers = useBuildVerseStore((state) => state.onboardingAnswers);
  const setAnswer = useBuildVerseStore((state) => state.setAnswer);
  const current = onboardingSteps[step];
  const progress = ((step + 1) / onboardingSteps.length) * 100;

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl place-items-center px-4 py-10">
      <div className="w-full">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Logo />
          <Badge>{step + 1}/{onboardingSteps.length} signal scan</Badge>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-[var(--ember)]" animate={{ width: `${progress}%` }} />
        </div>
        <motion.div key={current.id} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="p-7">
            <Badge><Bot size={14} /> AI onboarding</Badge>
            <h1 className="mt-6 text-4xl font-semibold leading-tight">{current.question}</h1>
            <p className="mt-5 leading-8 text-white/58">Choose what feels true right now. roots&wings will use this as a starting map, not a permanent label.</p>
          </Card>
          <Card className="p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {current.options.map((option) => {
                const selected = answers[current.id]?.includes(option);
                return (
                  <motion.button
                    key={option}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setAnswer(current.id, option, current.type as "single" | "multi")}
                    className={`min-h-28 rounded-3xl border p-5 text-left text-lg font-semibold transition ${selected ? "border-[var(--ember)] bg-[var(--ember-soft)] text-white" : "border-white/12 bg-white/[0.04] text-white/72 hover:bg-white/[0.08]"}`}
                  >
                    <span className="mb-5 grid size-10 place-items-center rounded-full bg-white/[0.08]">{selected ? <Check size={20} /> : <Plus size={20} />}</span>
                    {option}
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-between">
              <Button variant="secondary" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>Back</Button>
              {step === onboardingSteps.length - 1 ? (
                <LinkButton href="/dashboard">Generate my universe <Sparkles size={18} /></LinkButton>
              ) : (
                <Button onClick={() => setStep((value) => value + 1)}>Continue <ChevronRight size={18} /></Button>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      <AIMentor />
    </>
  );
}

function DashboardPage() {
  const xp = useBuildVerseStore((state) => state.xp);
  const streak = useBuildVerseStore((state) => state.streak);
  const recommendations = getRecommendations({ selectedInterests: ["storytelling", "sports", "design"], engagedTags: ["nature", "data"] });

  return (
    <AppShell>
      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6 sm:p-8">
          <Badge><Sparkles size={14} /> Today in your universe</Badge>
          <h1 className="mt-6 text-[clamp(2.4rem,6vw,5.8rem)] font-semibold leading-none">Good afternoon, Aarya.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/62">Your strongest signal this week is storytelling-heavy exploration. The mentor recommends a documentary quest and one sports analytics world.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/feed">Open discovery feed <ArrowRight size={18} /></LinkButton>
            <LinkButton href="/profile" variant="secondary">View profile</LinkButton>
          </div>
        </Card>
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-3">
            <MiniStat label="XP" value={xp.toLocaleString()} icon={Zap} />
            <MiniStat label="Streak" value={`${streak} days`} icon={Flame} />
            <MiniStat label="Saved worlds" value="12" icon={Bookmark} />
            <MiniStat label="Level" value="Explorer 7" icon={Trophy} />
          </div>
        </Card>
      </section>
      <section className="mt-8 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">AI insight</h2>
          <p className="mt-4 leading-7 text-white/62">You seem to enjoy making meaning from real-world observations. Try worlds where research becomes story: documentary filmmaking, sports analytics, behavioral psychology.</p>
          <div className="mt-6 space-y-4">
            {skills.slice(0, 3).map((skill) => <SkillBar key={skill.label} {...skill} />)}
          </div>
        </Card>
        <div id="challenges" className="grid gap-5 md:grid-cols-2">
          {challenges.slice(0, 2).map((challenge) => <ChallengeCard key={challenge.id} challenge={challenge} />)}
        </div>
      </section>
      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold">Trending hidden worlds</h2>
          <a href="/feed" className="text-sm text-white/58 hover:text-white">See all</a>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">{recommendations.slice(0, 3).map((card, index) => <DiscoveryCard key={card.id} card={card} index={index} />)}</div>
      </section>
    </AppShell>
  );
}

function MiniStat({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Zap }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-4">
      <Icon className="mb-4 text-[var(--ember)]" size={20} />
      <strong className="block text-2xl">{value}</strong>
      <span className="text-xs text-white/45">{label}</span>
    </div>
  );
}

function SkillBar({ label, value, icon: Icon }: { label: string; value: number; icon: typeof Wand2 }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2 text-white/74"><Icon size={16} /> {label}</span>
        <span className="text-white/42">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-[var(--ember)]" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} /></div>
    </div>
  );
}

function DiscoveryCard({ card, index }: { card: (typeof interestCards)[number] & { reason?: string }; index: number }) {
  const saved = useBuildVerseStore((state) => state.saved.includes(card.id));
  const toggleSaved = useBuildVerseStore((state) => state.toggleSaved);
  return (
    <motion.article {...fadeUp} transition={{ delay: index * 0.06, duration: 0.6 }}>
      <Card className="h-full p-4">
        <div className="relative aspect-[1.35] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <img src={card.image} alt="" className="h-full w-full object-cover opacity-78 transition duration-500 hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <button onClick={() => toggleSaved(card.id)} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-black/70 backdrop-blur">
            <Bookmark size={18} fill={saved ? "currentColor" : "none"} className={saved ? "text-[var(--ember)]" : "text-white"} />
          </button>
          <Badge className="absolute bottom-3 left-3">{card.type}</Badge>
        </div>
        <div className="p-2 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="text-orange-100">{card.category}</Badge>
            <Badge>{card.xp} XP</Badge>
          </div>
          <h3 className="mt-4 text-2xl font-semibold">{card.title}</h3>
          <p className="mt-3 leading-7 text-white/58">{card.description}</p>
          {card.reason ? <p className="mt-3 text-sm text-[var(--mint)]">{card.reason}</p> : null}
          <div className="mt-5 flex items-center gap-3">
            <LinkButton href={`/challenges/${card.id}`} className="min-h-10 px-4">Try This</LinkButton>
            <div className="min-w-0 flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[var(--ember)]" style={{ width: `${card.progress}%` }} /></div>
            </div>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

function FeedPage() {
  const groups = ["Familiar Interest", "Adjacent Possibility", "Hidden World"];
  return (
    <AppShell>
      <PageTitle eyebrow="Discovery Feed" title="A future feed that expands you." copy="No infinite dopamine scroll. Just meaningful worlds, creator stories, career paths, challenges, and opportunities to sample." />
      <div className="mb-8 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {["For you", "Filmmaking", "Design", "AI", "Sports", "Nature", "Psychology"].map((item) => <Badge key={item} className="shrink-0 px-4 py-2">{item}</Badge>)}
      </div>
      <div className="grid gap-12">
        {groups.map((group) => (
          <section key={group}>
            <h2 className="mb-5 text-3xl font-semibold">{group}s</h2>
            <div className="grid gap-5 lg:grid-cols-3">
              {interestCards.filter((card) => card.category === group).map((card, index) => <DiscoveryCard key={card.id} card={card} index={index} />)}
            </div>
          </section>
        ))}
      </div>
    </AppShell>
  );
}

function ChallengeCard({ challenge }: { challenge: (typeof challenges)[number] }) {
  return (
    <Card className="p-6">
      <challenge.icon className="mb-6 text-[var(--ember)]" size={32} />
      <div className="flex flex-wrap gap-2"><Badge>{challenge.difficulty}</Badge><Badge>{challenge.minutes} min</Badge><Badge>{challenge.reward} XP</Badge></div>
      <h3 className="mt-5 text-2xl font-semibold">{challenge.title}</h3>
      <p className="mt-3 leading-7 text-white/58">{challenge.intro}</p>
      <LinkButton href={`/challenges/${challenge.id}`} className="mt-5">Open challenge</LinkButton>
    </Card>
  );
}

function ChallengePage() {
  const completeChallenge = useBuildVerseStore((state) => state.completeChallenge);
  const challenge = challenges[1];
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="p-7">
          <challenge.icon className="mb-6 text-[var(--ember)]" size={38} />
          <Badge>{challenge.difficulty} challenge</Badge>
          <h1 className="mt-5 text-5xl font-semibold leading-tight">{challenge.title}</h1>
          <p className="mt-5 leading-8 text-white/62">{challenge.intro}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <MiniStat label="Reward" value={`${challenge.reward} XP`} icon={Zap} />
            <MiniStat label="Time" value={`${challenge.minutes}m`} icon={Flame} />
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">Quest steps</h2>
          <div className="mt-5 grid gap-3">
            {challenge.steps.map((step, index) => (
              <div key={step} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--ember)] text-sm font-bold">{index + 1}</span>
                <p className="text-white/72">{step}</p>
              </div>
            ))}
          </div>
          <label className="mt-6 grid min-h-36 place-items-center rounded-3xl border border-dashed border-white/18 bg-white/[0.035] p-6 text-center">
            <Upload className="mb-3 text-white/45" />
            <span className="font-semibold">Upload project draft</span>
            <span className="mt-1 text-sm text-white/42">Video, image, audio, doc, or link placeholder</span>
            <input type="file" className="hidden" />
          </label>
          <textarea placeholder={challenge.reflection} className="mt-4 min-h-28 w-full rounded-3xl border border-white/12 bg-black/30 p-4 outline-none placeholder:text-white/35 focus:border-[var(--ember)]" />
          <Button className="mt-4 w-full" onClick={() => completeChallenge(challenge.reward)}>Submit reflection and earn XP</Button>
        </Card>
      </div>
    </AppShell>
  );
}

function PageTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="mb-8">
      <Badge>{eyebrow}</Badge>
      <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] font-semibold leading-none">{title}</h1>
      {copy ? <p className="mt-5 max-w-3xl text-lg leading-8 text-white/62">{copy}</p> : null}
    </div>
  );
}

function ProfilePage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Identity Portfolio" title="Evidence of who you are becoming." />
      <div className="grid gap-5 lg:grid-cols-4">{profileStats.map((stat) => <MiniStat key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />)}</div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">Skills graph</h2>
          <div className="mt-6 space-y-5">{skills.map((skill) => <SkillBar key={skill.label} {...skill} />)}</div>
        </Card>
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">Growth timeline</h2>
          <div className="mt-6 space-y-4">
            {["Completed mini documentary reflection", "Saved Ethical Hacking as adjacent world", "Joined Young Filmmakers", "Earned Courage to Try badge"].map((item, index) => (
              <div key={item} className="flex gap-4">
                <span className="mt-1 size-3 rounded-full bg-[var(--ember)]" />
                <div>
                  <p className="font-semibold">{item}</p>
                  <p className="text-sm text-white/42">{index + 1} days ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function OpportunitiesPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Opportunity Radar" title="Real-world doors for beginner explorers." copy="Competitions, workshops, collaborations, volunteering, internships, and youth labs matched to your curiosity." />
      <div className="grid gap-5 md:grid-cols-2">
        {opportunities.map((item) => (
          <Card key={item.role} className="p-6">
            <div className="flex items-start justify-between gap-4">
              <Badge>{item.badge}</Badge>
              <Badge>{item.mode}</Badge>
            </div>
            <h2 className="mt-5 text-3xl font-semibold">{item.role}</h2>
            <p className="mt-2 text-white/56">{item.org}</p>
            <p className="mt-5 text-sm text-[var(--mint)]">Best fit: {item.fit}</p>
            <Button className="mt-6">Apply <ArrowRight size={18} /></Button>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

function CommunityPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Community Spaces" title="Find people building tiny brave things." />
      <div className="grid gap-5 md:grid-cols-2">
        {communities.map((community) => (
          <Card key={community.name} className="p-6">
            <community.icon style={{ color: community.accent }} size={34} />
            <h2 className="mt-5 text-3xl font-semibold">{community.name}</h2>
            <p className="mt-2 text-white/52">{community.members} members</p>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-white/72">{community.pulse}</p>
              <div className="mt-4 flex gap-2 text-white/48"><Heart size={17} /> <MessageCircle size={17} /> <Users size={17} /></div>
            </div>
            <Button className="mt-5">Join space</Button>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

function ParentPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Parent Dashboard" title="Your child is growing through curiosity." copy="A calm view of strengths, consistency, emerging interests, and supportive opportunities without pressure or toxic comparison." />
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">Emerging strengths</h2>
          <div className="mt-6 space-y-5">{skills.slice(0, 4).map((skill) => <SkillBar key={skill.label} {...skill} />)}</div>
        </Card>
        <Card className="p-6">
          <h2 className="text-2xl font-semibold">Reassuring signals</h2>
          <div className="mt-5 grid gap-3">
            {["Consistent exploration for 9 days", "Completed 3 reflection prompts", "Shows high confidence after creative tasks", "Opportunities discovered in storytelling and design"].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"><Check className="text-[var(--mint)]" size={20} /> <span className="text-white/72">{item}</span></div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function AIMentor() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "ai", text: "You seem to enjoy storytelling-heavy activities. Want to explore documentary filmmaking?" }
  ]);
  const [text, setText] = useState("");

  function send() {
    if (!text.trim()) return;
    const value = text.trim();
    setMessages((items) => [...items, { from: "user", text: value }, { from: "ai", text: "Tiny quest idea: try a 20-minute experiment, then rate energy, focus, and curiosity. I can turn that into a roadmap." }]);
    setText("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <Card className="mb-3 w-[min(92vw,380px)] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-[var(--ember)]"><Bot size={20} /></span><div><strong>roots&wings Mentor</strong><p className="text-xs text-white/45">AI-ready mock mode</p></div></div>
            <button onClick={() => setOpen(false)}><X size={18} /></button>
          </div>
          <div className="mt-4 max-h-80 space-y-3 overflow-auto pr-1">
            {messages.map((message, index) => (
              <div key={index} className={`rounded-2xl p-3 text-sm leading-6 ${message.from === "ai" ? "bg-white/[0.07] text-white/74" : "ml-10 bg-[var(--ember)] text-white"}`}>{message.text}</div>
            ))}
            <div className="flex gap-2">
              {["Roadmap", "Try a quest", "Why this fit?"].map((pill) => <button key={pill} onClick={() => setText(pill)} className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/58">{pill}</button>)}
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <input value={text} onChange={(event) => setText(event.target.value)} onKeyDown={(event) => event.key === "Enter" && send()} placeholder="Ask your mentor..." className="min-w-0 flex-1 rounded-full border border-white/12 bg-black/35 px-4 outline-none placeholder:text-white/35" />
            <Button onClick={send} className="min-h-11 px-4"><Send size={16} /></Button>
          </div>
        </Card>
      ) : null}
      <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} onClick={() => setOpen((value) => !value)} className="grid size-16 place-items-center rounded-full bg-[var(--ember)] text-white shadow-[0_18px_60px_rgba(255,107,44,0.42)]" aria-label="Open AI mentor">
        <Bot size={26} />
      </motion.button>
    </div>
  );
}

function ArchitectureNote() {
  const schemaPreview = useMemo(() => databaseSchema.trim().split("\n").slice(0, 16).join("\n"), []);
  return (
    <Card className="mt-8 p-6">
      <h2 className="text-2xl font-semibold">Backend-ready architecture</h2>
      <p className="mt-3 leading-7 text-white/58">Supabase tables, mock recommendation logic, and API routes are included so the MVP can swap from local mock state to real auth, database, storage, and OpenAI calls.</p>
      <pre className="mt-5 max-h-80 overflow-auto rounded-2xl border border-white/10 bg-black/55 p-4 text-xs leading-6 text-white/62">{schemaPreview}</pre>
    </Card>
  );
}

export function BuildVerseApp({ view }: { view: View }) {
  return (
    <div className="app-bg">
      {view === "landing" ? <LandingPage /> : null}
      {view === "login" ? <AuthPage mode="login" /> : null}
      {view === "signup" ? <AuthPage mode="signup" /> : null}
      {view === "onboarding" ? <OnboardingPage /> : null}
      {view === "dashboard" ? <DashboardPage /> : null}
      {view === "feed" ? <FeedPage /> : null}
      {view === "challenge" ? <ChallengePage /> : null}
      {view === "profile" ? <ProfilePage /> : null}
      {view === "opportunities" ? <OpportunitiesPage /> : null}
      {view === "community" ? <CommunityPage /> : null}
      {view === "parent" ? <ParentPage /> : null}
      {["dashboard", "profile"].includes(view) ? <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"><ArchitectureNote /></div> : null}
    </div>
  );
}
