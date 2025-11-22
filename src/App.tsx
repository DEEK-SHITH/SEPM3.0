import { FormEvent, useState } from "react";
import mascotOwl from "./assets/885298d29d01498c83fd4ad2061c6a2a.jpeg";

const highlights = [
  {
    title: "Story-led quests",
    description:
      "Kids unlock STEAM skills through animated adventures, mini games, and cheerful rewards that build real confidence.",
    icon: "🌟",
  },
  {
    title: "Parent-friendly insights",
    description:
      "Track growth with weekly progress snapshots, printable badges, and bedtime conversation starters for every lesson.",
    icon: "📈",
  },
  {
    title: "Certified mentors",
    description:
      "Live-loving educators host bite-sized video circles so every child speaks, creates, and shines in safe small groups.",
    icon: "🧑‍🏫",
  },
];

const pricingTiers = [
  {
    age: "Ages 3-5",
    label: "Curiosity Sprouts",
    price: "$19",
    frequency: "per month",
    perks: ["15-minute playlabs", "Phonics + art mashups", "Printable play packs"],
    accent: "bg-lemon-200",
  },
  {
    age: "Ages 6-9",
    label: "Imagination Explorers",
    price: "$29",
    frequency: "per month",
    perks: ["Project quests weekly", "Live mentor circles", "Scratch Jr. coding badges"],
    accent: "bg-sky-200",
  },
  {
    age: "Ages 10-12",
    label: "Future Inventors",
    price: "$39",
    frequency: "per month",
    perks: ["Design thinking labs", "AI creativity studio", "Monthly showcase challenges"],
    accent: "bg-coral-200",
  },
];

const testimonials = [
  {
    quote:
      "LumiLeap turned screen time into creativity time. My daughter begs to show me her animated stories every Friday!",
    parent: "Riley P.",
    child: "Parent of a 7-year-old adventurer",
  },
  {
    quote:
      "We signed up for the STEAM quests and the growth reports made it so easy to see real progress week to week.",
    parent: "Monica L.",
    child: "Parent of 9-year-old twins",
  },
];

function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlistSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-lemon-50 via-white to-sky-50 text-navy">
      <div
        className="flex min-h-dvh flex-col"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="relative flex-1">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-24 left-6 h-60 w-60 rounded-full bg-lemon-200 blur-3xl opacity-70" />
            <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-sky-200 blur-[120px] opacity-70" />
            <div className="absolute bottom-0 left-1/3 h-56 w-56 -translate-x-1/2 rounded-full bg-coral-200 blur-[120px] opacity-60" />
          </div>

          <header className="mx-auto flex w-full max-w-content items-center justify-between px-6 pt-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lemon-300 shadow-playful">
                <span className="text-2xl" role="img" aria-label="Sparkle star">
                  ✨
                </span>
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight">LumiLeap</p>
                <p className="text-sm text-navy/70">Kids imagine brighter with every tap</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="#pricing"
                className="hidden rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-navy shadow-playful/30 backdrop-blur mobile:flex active:scale-95 transition-transform"
              >
                Pricing
              </a>
              <a
                href="#waitlist"
                className="hidden rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-playful backdrop-blur mobile-lg:flex active:scale-95 transition-transform"
              >
                Join parent waitlist
              </a>
            </div>
          </header>

          <main className="mx-auto w-full max-w-content px-6 pb-16 pt-10">
            <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-coral-500 shadow-playful/40 backdrop-blur">
                  <span role="img" aria-label="Party popper">
                    🎉
                  </span>
                  Launching Spring 2026 – Reserve a spot early
                </span>
                <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight mobile:text-5xl">
                  Playful learning missions that parents trust and kids can&#39;t wait to rejoin
                </h1>
                <p className="text-lg text-navy/80 mobile-lg:text-xl">
                  LumiLeap blends imaginative storytelling, live mentor magic, and project-based STEAM adventures so every child feels like the hero of their own learning saga.
                </p>
                <div className="flex flex-col gap-4 mobile:flex-row mobile:items-center">
                  <a
                    href="#waitlist"
                    className="min-h-touch rounded-full bg-coral-400 px-6 py-3 text-center font-semibold text-white shadow-playful transition-transform active:scale-95 mobile:px-8"
                  >
                    Get parent launch updates
                  </a>
                  <a
                    href="#demo"
                    className="min-h-touch rounded-full border border-navy/15 bg-white/80 px-6 py-3 text-center font-semibold text-navy shadow-playful/20 backdrop-blur transition-transform active:scale-95"
                  >
                    Watch a sneak peek
                  </a>
                </div>
                <div className="flex flex-wrap gap-6 text-sm text-navy/70">
                  <div className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-playful/30 backdrop-blur">
                    <span className="text-2xl" role="img" aria-label="Rocket">
                      🚀
                    </span>
                    <div>
                      <p className="font-heading text-lg font-semibold text-navy">12K+</p>
                      <p>Play-based learning moments delivered in beta</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-playful/30 backdrop-blur">
                    <span className="text-2xl" role="img" aria-label="Handshake">
                      🤝
                    </span>
                    <div>
                      <p className="font-heading text-lg font-semibold text-navy">3:1</p>
                      <p>Average mentor to kid spotlight ratio</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative" id="demo">
                <div className="absolute -top-16 right-6 hidden w-32 rotate-3 select-none rounded-3xl bg-lemon-200 px-4 py-3 shadow-playful lg:block">
                  <img
                    src={mascotOwl}
                    alt="Lumi the owl mentor holding a tablet"
                    className="h-auto w-full"
                  />
                </div>
                <div className="relative overflow-hidden rounded-[28px] border-2 border-white/60 bg-white/80 shadow-playful backdrop-blur">
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy/60">
                    <span className="h-3 w-3 rounded-full bg-coral-300" />
                    <span className="h-3 w-3 rounded-full bg-lemon-300" />
                    <span className="h-3 w-3 rounded-full bg-sky-300" />
                  </div>
                  <video
                    className="h-[220px] w-full rounded-[24px] bg-black object-cover mobile:h-[260px] tablet:h-[320px]"
                    controls
                    preload="metadata"
                    poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23FFE866;stop-opacity:1'/%3E%3Cstop offset='50%25' style='stop-color:%23B3DDFF;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23FF8C85;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='450' fill='url(%23grad)'/%3E%3Cpolygon points='340,225 480,300 480,150' fill='%23FFFFFF'/%3E%3C/svg%3E"
                  >
                    <source src={new URL("./assets/6f8836d942c240e3a6081de518b7e37c.mp4", import.meta.url).href} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </section>

            <section className="mt-16 space-y-10">
              <div className="flex flex-col gap-4 mobile:flex-row mobile:items-end mobile:justify-between">
                <h2 className="font-heading text-3xl font-semibold text-navy mobile:text-4xl">
                  Why edtech creators love building with LumiLeap
                </h2>
                <p className="max-w-[520px] text-base text-navy/70">
                  We&#39;ve crafted playful systems, safety rails, and measurement dashboards so you can focus on the magic of your curriculum.
                </p>
              </div>
              <div className="grid gap-6 tablet:grid-cols-3">
                {highlights.map((highlight) => (
                  <article
                    key={highlight.title}
                    className="group flex flex-col justify-between rounded-3xl bg-white/80 p-6 shadow-playful transition-transform hover:-translate-y-1 hover:shadow-playful/80 active:scale-95"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lemon-300 text-2xl shadow-playful">
                        <span role="img" aria-hidden="true">
                          {highlight.icon}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-navy">
                        {highlight.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm text-navy/70 mobile:text-base">
                      {highlight.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section id="pricing" className="mt-20 space-y-8">
              <div className="flex flex-col gap-4 mobile:flex-row mobile:items-center mobile:justify-between">
                <div>
                  <h2 className="font-heading text-3xl font-semibold text-navy mobile:text-4xl">
                    Age-based pricing that grows with curiosity
                  </h2>
                  <p className="mt-2 text-base text-navy/70">
                    Choose the track that matches your child’s grade band. Switch tiers anytime as skills blossom.
                  </p>
                </div>
                <div className="rounded-full bg-white/70 px-5 py-3 text-sm font-semibold text-navy shadow-playful/40 backdrop-blur">
                  No contracts • Pause or swap levels anytime
                </div>
              </div>
              <div className="grid gap-6 tablet:grid-cols-3">
                {pricingTiers.map((tier) => (
                  <article
                    key={tier.label}
                    className="flex h-full flex-col gap-5 rounded-[28px] border border-navy/10 bg-white/80 p-6 shadow-playful"
                  >
                    <div className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold text-navy ${tier.accent} shadow-playful/40`}>
                      {tier.age}
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-semibold text-navy">
                        {tier.label}
                      </h3>
                      <p className="mt-1 text-sm text-navy/70">Curated missions, clubs, and mentor support</p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-4xl font-semibold text-navy">{tier.price}</span>
                      <span className="text-sm text-navy/60">{tier.frequency}</span>
                    </div>
                    <ul className="space-y-2 text-sm text-navy/80">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <span className="mt-1 text-coral-400">•</span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="mt-auto min-h-touch rounded-full bg-navy px-6 py-3 font-semibold text-white shadow-playful transition-transform active:scale-95"
                    >
                      Reserve this track
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-20 grid gap-8 tablet:grid-cols-[0.8fr_1.2fr] tablet:items-center">
              <div className="rounded-[32px] bg-white/80 p-8 shadow-playful">
                <h2 className="font-heading text-3xl font-semibold text-navy">
                  Built by dreamers, validated by parents
                </h2>
                <p className="mt-4 text-base text-navy/70">
                  We partner with edtech creators to co-develop immersive learning arcs. Parents stay informed with bite-sized recaps, progress heatmaps, and playful extension ideas for weekends.
                </p>
                <div className="mt-6 grid gap-4">
                  {testimonials.map((testimonial) => (
                    <blockquote key={testimonial.parent} className="rounded-3xl border border-navy/10 bg-white/90 p-6 shadow-playful/50">
                      <p className="text-base italic text-navy/80">“{testimonial.quote}”</p>
                      <footer className="mt-4 text-sm font-semibold text-navy">
                        {testimonial.parent}
                        <span className="block text-xs font-normal text-navy/60">{testimonial.child}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[32px] border border-navy/10 bg-gradient-to-br from-sky-100 via-lemon-100 to-coral-100 p-8 shadow-playful">
                <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-white/60 blur-3xl" />
                <div className="relative space-y-4">
                  <h3 className="font-heading text-2xl font-semibold text-navy">
                    Creator toolkit included
                  </h3>
                  <ul className="space-y-3 text-base text-navy/80">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 text-coral-400">★</span>
                      <span>Drag-and-drop mission builder with storyboard templates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 text-coral-400">★</span>
                      <span>Kid-safe community prompts moderated by Lumi mentors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 text-coral-400">★</span>
                      <span>Actionable growth insights and executive-ready reports</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm font-semibold text-navy shadow-playful/50 backdrop-blur">
                    Family privacy by design
                  </div>
                  <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm font-semibold text-navy shadow-playful/50 backdrop-blur">
                    COPPA-ready experience
                  </div>
                </div>
              </div>
            </section>

            <section id="waitlist" className="mt-20 rounded-[36px] border border-navy/10 bg-white/85 p-8 shadow-playful backdrop-blur">
              <div className="grid gap-8 tablet:grid-cols-[1.1fr_0.9fr] tablet:items-center">
                <div className="space-y-4">
                  <h2 className="font-heading text-3xl font-semibold text-navy mobile:text-4xl">
                    Be first to meet Lumi the mentor owl
                  </h2>
                  <p className="text-base text-navy/70">
                    Join our parent launch list for playful previews, early bird pricing, and co-creator town halls with the LumiLeap team.
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm text-navy/60">
                    <span className="rounded-full bg-lemon-200 px-4 py-2 font-semibold">
                      2,400+ families waiting
                    </span>
                    <span className="rounded-full bg-sky-200 px-4 py-2 font-semibold">
                      Weekly sneak peek missions
                    </span>
                  </div>
                </div>
                <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                  <div className="grid gap-3 tablet:grid-cols-2">
                    <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
                      Parent name
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Jamie Rivera"
                        className="min-h-touch rounded-2xl border border-navy/15 bg-white/90 px-4 font-medium text-navy shadow-inner focus:border-sky-400 focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
                      Email address
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="min-h-touch rounded-2xl border border-navy/15 bg-white/90 px-4 font-medium text-navy shadow-inner focus:border-sky-400 focus:outline-none"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
                    Child age range
                    <select
                      name="ageRange"
                      required
                      defaultValue=""
                      className="min-h-touch rounded-2xl border border-navy/15 bg-white/90 px-4 font-medium text-navy shadow-inner focus:border-sky-400 focus:outline-none"
                    >
                      <option value="" disabled>
                        Choose an age band
                      </option>
                      <option value="3-5">3 - 5 years</option>
                      <option value="6-9">6 - 9 years</option>
                      <option value="10-12">10 - 12 years</option>
                      <option value="13+">13 years and up</option>
                    </select>
                  </label>
                  <label className="flex items-start gap-3 text-xs text-navy/60">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      className="mt-1 h-4 w-4 rounded border-navy/30 text-coral-400 focus:ring-0 focus:ring-offset-0"
                    />
                    I agree to receive early access updates and playful previews from LumiLeap.
                  </label>
                  <button
                    type="submit"
                    className="w-full min-h-touch rounded-full bg-coral-400 px-6 py-3 text-center font-semibold text-white shadow-playful transition-transform active:scale-95"
                  >
                    {submitted ? "You’re on the waitlist!" : "Join the launch waitlist"}
                  </button>
                  {submitted && (
                    <p className="text-sm font-semibold text-coral-500">
                      Hoot! Lumi will land in your inbox soon with playful previews.
                    </p>
                  )}
                </form>
              </div>
            </section>
          </main>
        </div>

        <footer className="border-t border-white/60 bg-white/70">
          <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-6 py-6 text-sm text-navy/70 mobile:flex-row mobile:items-center mobile:justify-between">
            <p className="font-heading text-lg font-semibold text-navy">LumiLeap</p>
            <p>© {new Date().getFullYear()} LumiLeap Labs. Nurturing curiosity with play-first learning.</p>
            <div className="flex items-center gap-4">
              <a href="#waitlist" className="underline-offset-2 transition-colors hover:text-navy">
                Join waitlist
              </a>
              <a href="mailto:hello@lumileap.com" className="underline-offset-2 transition-colors hover:text-navy">
                hello@lumileap.com
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
