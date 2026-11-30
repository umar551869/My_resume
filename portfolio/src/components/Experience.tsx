"use client"

import { motion } from "motion/react"

const roles = [
  {
    company: "Wurxmedia",
    title: "AI/ML Engineer",
    dates: "February 2026 – Present",
    location: "Lahore, Pakistan",
    highlights: [
      "Building AI backends with LLM integrations, retrieval workflows, structured data extraction, and API services.",
      "Developing website auditing and video compliance systems that combine deterministic checks, semantic matching, and evidence-grounded LLM reasoning.",
      "Designing role-aware document assistance so people can get useful answers from company knowledge while access controls protect restricted information.",
    ],
  },
  {
    company: "TAREENITY",
    title: "Machine Learning Intern",
    dates: "June 2025 – August 2025",
    location: "",
    highlights: [
      "Prepared and cleaned datasets for machine learning workflows, improving consistency and readiness for analysis.",
      "Performed exploratory data analysis and feature engineering to identify patterns and support model development.",
      "Benchmarked machine learning models and evaluated their performance to inform model selection.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Where I’ve Made an Impact</p>
          <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((role, index) => (
            <motion.article
              key={role.company}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-card p-8 rounded-3xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-2xl font-bold">{role.company}</h3>
                  <p className="text-blue-500 font-semibold mt-1">{role.title}</p>
                </div>
                <div className="text-right text-sm text-muted">
                  <p>{role.dates}</p>
                  {role.location && <p>{role.location}</p>}
                </div>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed opacity-90 list-disc pl-5">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
