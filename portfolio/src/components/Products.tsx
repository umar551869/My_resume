"use client"

import * as React from "react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel"

type Product = {
  name: string
  category: string
  stack: string
  description: string
  focus: string
  href?: string
  /** Two-line label shown on the carousel card. */
  cardTitle: string
  card: Pick<WarpCard, "value" | "body" | "unit" | "detail" | "labels" | "numeral" | "accent" | "glow" | "mesh">
}

const products: Product[] = [
  {
    name: "Role-Aware Company AI Assistant",
    category: "Secure knowledge assistant",
    stack: "Generative AI · Document Intelligence · Role-Based Access",
    description:
      "Answers questions using company reports, documents, and learning materials. Responses are tailored to each role and grounded in permitted source material, helping teams find what they need while keeping restricted information protected.",
    focus: "Permission-aware answers",
    cardTitle: "Role-Aware\nAI Assistant",
    card: {
      value: "01",
      body: "Role-scoped answers over company reports and learning material, grounded only in sources the asker is permitted to see.",
      detail: "ring",
      numeral: ["#3ad2ff", "#8cf6ff"],
      accent: "#7fe8ff",
      glow: "#12b0e8",
      mesh: ["#022852", "#031e3f", "#031934", "#021831", "#021b36", "#022246", "#022345", "#020e1e", "#01040f", "#000416", "#020b31", "#021c57", "#01172f", "#01010c", "#03001d", "#0a0f4c", "#112383", "#0b36af", "#021142", "#050b47", "#0c2e8f", "#165bd4", "#1675fd", "#167bff", "#03288e", "#0438af", "#0d66e7", "#107eec", "#30afff", "#71dcff", "#0356e8", "#0259ec", "#0945b0", "#001a49", "#3f7c9d", "#d4ffff", "#0365ff", "#0256ea", "#052a87", "#00001f", "#1f4c7b", "#9ee7ff"],
    },
  },
  {
    name: "AEO/GEO Website Audit Platform",
    category: "AI search visibility",
    stack: "Python · FastAPI · PostgreSQL · Alembic · Docker",
    description:
      "Audits websites for technical health and visibility across AI search. The platform covers crawling, page inspection, structured data, and AI-crawler access, with asynchronous jobs and isolated rendering workflows.",
    focus: "Safe, actionable site analysis",
    cardTitle: "AEO/GEO\nAudit Platform",
    card: {
      value: "02",
      body: "Crawls a site and checks technical health, structured data and AI-crawler access, running the heavy rendering in isolated async jobs.",
      detail: "slider",
      labels: ["Crawl", "Report"],
      numeral: ["#e2a6ff", "#fff6ff"],
      accent: "#d9a8ff",
      glow: "#62bce8",
      mesh: ["#4c2d5f", "#3b2245", "#3e285b", "#33204f", "#381844", "#572571", "#644096", "#4f3688", "#8358f6", "#8d54f3", "#5e20ac", "#6e24b7", "#482e6d", "#261b48", "#825bf6", "#d48cff", "#d07bff", "#b359ff", "#2d1837", "#140a1b", "#2c1d66", "#3a2383", "#693bca", "#8b42ef", "#411c5b", "#300753", "#3b006e", "#500f79", "#7e31c1", "#9541f3", "#44245a", "#3f0c69", "#6f15b9", "#d17cff", "#e2a3ff", "#a668ff", "#4b2f60", "#4d2172", "#6819aa", "#9b48dc", "#965dc9", "#7745c4"],
    },
  },
  {
    name: "TikTok Shop Video Compliance",
    category: "Creator content analysis",
    stack: "Python · FastAPI · Gemini · React · TypeScript · Supabase",
    description:
      "Sorts the TikTok creator videos a brand collects each month by the marketing angle they use, so a month of content becomes a clear view of which angles work and which creators are active. A FastAPI service runs each video through a six-step Gemini pipeline judged against the brand's creative briefs, while a React and TypeScript admin app on Supabase lets staff queue videos and read results. A scheduled worker batches the two together, backing off when TikTok or the model is unavailable and rotating across brands so one failure can't stall the queue. Built for dependability: 58 coded, plain-English errors that each carry a hint, live progress such as “step 3 of 6, 12 of 39 videos judged”, automatic skipping of undownloadable videos, and over 330 backend tests.",
    focus: "Dependable batch evaluation with traceable failures",
    cardTitle: "TikTok Shop\nVideo Compliance",
    card: {
      value: "6",
      body: "A six-step Gemini pipeline judges each creator video against the brand's briefs, so a month of content sorts by marketing angle.",
      detail: "wave",
      numeral: ["#f4eeb6", "#c4c688"],
      accent: "#f6efc0",
      glow: "#dacbe9",
      mesh: ["#ff623e", "#f57337", "#e49435", "#fba03f", "#ef6b36", "#f14c36", "#f29a3e", "#a0a92e", "#a2ba36", "#fffe65", "#ffd852", "#f2863b", "#a5b12e", "#46821d", "#6a6127", "#b88b44", "#b6bd41", "#c4b838", "#7e9f27", "#3b5a19", "#412c10", "#0d1700", "#255b0c", "#98ad28", "#a5b232", "#3e7c1e", "#002800", "#00300f", "#5b9745", "#c1b833", "#f3983b", "#b3b431", "#6fa31f", "#9bc976", "#edd896", "#fd8c3d", "#ff5f3b", "#ff7d47", "#ffa880", "#ffc1d8", "#ff8d99", "#ff5438"],
    },
  },
  {
    name: "Prism",
    category: "TikTok Shop creator analytics",
    stack: "React · TypeScript · Vite · Tailwind · Supabase",
    description:
      "A SaaS platform that syncs live GMV, ad spend, and video performance from TikTok Shop and TikTok Ads, then attributes results by creator, brand, and video. Creators can see what they earned, which content drove it, and which offers to pursue. Branded hubs and briefs, an offer pipeline from invitation to approved video, contests, verified shareable rate cards, and a brand-side admin console support the full partnership workflow. Built with React, TypeScript, Vite, Tailwind, Supabase (Postgres, row-level security, realtime, and storage), and serverless syncs, Prism also includes prerendered public pages, PWA support, and a consistent light/dark glass design system.",
    focus: "Revenue attribution and creator-brand workflows",
    href: "https://prism.wurxmedia.com",
    cardTitle: "Prism\ncreator analytics",
    card: {
      value: "04",
      body: "Syncs GMV, ad spend and video performance from TikTok Shop, then attributes earnings back to each creator, brand and video.",
      detail: "cross",
      labels: ["Spend", "in", "out"],
      numeral: ["#fffdf8", "#e8603f"],
      accent: "#ff6a3d",
      glow: "#6cc0ea",
      mesh: ["#48001c", "#400119", "#41011d", "#4b021e", "#47021a", "#480019", "#7e0036", "#8c0033", "#4b0120", "#10000c", "#1f010b", "#390116", "#e84396", "#ff568c", "#dc433c", "#0e0705", "#090004", "#2f0213", "#ff9fd9", "#ff6f90", "#a53625", "#190d05", "#050002", "#2f0110", "#ff67b5", "#b11348", "#000000", "#11000c", "#3e021b", "#8a0c31", "#e31771", "#5d0027", "#3a0021", "#620030", "#640627", "#dc184a", "#c10b5f", "#920245", "#ab054f", "#910041", "#650226", "#c01240"],
    },
  },
]

const cards: WarpCard[] = products.map(p => ({
  title: p.cardTitle,
  footer: p.focus,
  ...p.card,
}))

export function Products() {
  const [index, setIndex] = React.useState(0)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const active = products[index % products.length]
  // Exactly the page's own --background, so the carousel stage reads as part
  // of the page rather than a dark panel sitting on top of it.
  const stage = mounted && resolvedTheme === "dark" ? "#090d19" : "#f2f5fb"

  return (
    <section id="products" className="py-20 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Recent Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold">Applied AI Products</h2>
          <p className="text-muted max-w-2xl mx-auto mt-4 leading-relaxed">
            Practical AI systems designed around trustworthy answers, clear evidence, and real user needs.
          </p>
        </motion.div>

        {/*
          No glass frame: the stage colour matches the page background, so the
          ring reads as floating on the page. The component hard-codes
          minHeight:420 and a 5/4 aspect ratio, both of which have to be
          overridden for a shorter band.
        */}
        <div
          className="h-[290px] overflow-hidden sm:h-[330px] lg:h-[380px]"
          // The stage is a WebGL surface that fills with an opaque colour, so
          // it cannot simply be transparent. Feathering its edges removes the
          // hard panel boundary and lets it sit on the page gradient.
          style={{
            maskImage: "radial-gradient(125% 115% at 50% 50%, #000 52%, transparent 94%)",
            WebkitMaskImage: "radial-gradient(125% 115% at 50% 50%, #000 52%, transparent 94%)"
          }}
        >
          <WarpCarousel
            cards={cards}
            index={index}
            onIndexChange={setIndex}
            step={1}
            interval={5}
            background={stage}
            ariaLabel="Applied AI products"
            style={{ width: "100%", height: "100%", minHeight: 0, aspectRatio: "auto" }}
          />
        </div>

        {/*
          A grid, not flex-wrap: the labels differ enough in length that
          wrapping left a ragged three-row stack with two pills orphaned on the
          last line. Equal columns keep the row tidy at every width.
        */}
        <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
          {products.map((p, i) => {
            const isActive = i === index % products.length
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-current={isActive}
                className={`glass-button min-h-11 w-full rounded-full px-3 text-center text-xs font-semibold leading-tight sm:text-sm ${
                  isActive ? "glass-button--accent glass-button--active" : ""
                }`}
              >
                {p.name}
              </button>
            )
          })}
        </div>

        {/* Detail panel for the front card */}
        <motion.article
          key={active.name}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card mt-6 flex flex-col rounded-3xl p-8"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-500">{active.category}</p>
          <h3 className="mb-4 text-2xl font-bold">{active.name}</h3>
          <p className="text-sm leading-relaxed opacity-90">{active.description}</p>
          <div className="mt-6 border-t border-[var(--glass-border)] pt-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Product focus</p>
            <p className="mb-4 font-semibold">{active.focus}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">{active.stack}</p>
            {active.href && (
              <a
                href={active.href}
                target="_blank"
                rel="noreferrer"
                className="glass-button mt-5 inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold"
              >
                Visit {active.name} <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </motion.article>
      </div>
    </section>
  )
}
