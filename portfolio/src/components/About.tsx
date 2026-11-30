"use client"

import { motion } from "motion/react"

export function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="py-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Get To Know More</p>
          <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="glass-card max-w-4xl mx-auto p-8 md:p-12 rounded-3xl text-center mb-16"
        >
          <p className="text-lg leading-relaxed text-[var(--foreground)] opacity-90">
            AI/ML Engineer building practical AI products across Generative AI, NLP, retrieval-augmented generation, and
            multimodal evaluation. I turn complex requirements into reliable backend systems, with a focus on evidence-grounded
            outputs, traceability, and secure access to information.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="flex flex-col gap-6 w-full max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 rounded-3xl flex flex-col items-center text-center h-full justify-center"
            >
              <img src="/assets/experience.png" alt="Experience" className="w-12 h-12 mb-4 dark:invert" />
              <h3 className="text-xl font-bold mb-2">Experience</h3>
              <p className="text-muted">AI/ML Engineer at Wurxmedia, building LLM-powered backends, evaluation pipelines, and secure knowledge assistants.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card p-8 rounded-3xl flex flex-col items-center text-center h-full justify-center"
            >
              <img src="/assets/education.png" alt="Education" className="w-12 h-12 mb-4 dark:invert" />
              <h3 className="text-xl font-bold mb-2">Education</h3>
              <p className="text-muted">B.S. in Data Science<br />FAST-NUCES, Lahore · June 2026</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
