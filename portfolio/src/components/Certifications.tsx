"use client"

import { motion } from "motion/react"
import { Award } from "lucide-react"

const certifications = [
  {
    name: "Advanced TikTok Shop Ads Achievement",
    issuer: "TikTok Academy",
    date: "November 2026",
  },
  {
    name: "App Promotion Achievement",
    issuer: "TikTok Academy",
    date: "November 2026",
  },
  {
    name: "Advanced App Promotion Ads Achievement",
    issuer: "TikTok Academy",
    date: "November 2026",
  },
  {
    name: "Machine Learning Crash Course",
    issuer: "Google Developer Program",
    date: "",
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="py-20 min-h-[70vh] flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Ongoing Learning</p>
          <h2 className="text-4xl md:text-5xl font-bold">Certifications</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-6 rounded-2xl flex items-start gap-4"
            >
              <div className="glass w-12 h-12 flex items-center justify-center rounded-full shrink-0" aria-hidden="true">
                <Award className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="font-bold leading-snug">{certification.name}</h3>
                <p className="text-sm text-muted mt-2">{certification.issuer}</p>
                {certification.date && <p className="text-sm text-muted mt-1">{certification.date}</p>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
