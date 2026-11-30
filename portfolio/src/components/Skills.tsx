"use client"

import { motion, Variants } from "motion/react"

export function Skills() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
  }

  const genAISkills = [
    { name: "Generative AI & Large Language Models", level: "" },
    { name: "Retrieval-Augmented Generation (RAG)", level: "" },
    { name: "LangChain, Embeddings & Semantic Search", level: "" },
    { name: "Gemini, OpenAI GPT, LLaMA & Ollama", level: "" },
    { name: "NLP, Transformers & Hugging Face", level: "" },
    { name: "Multimodal AI & Computer Vision", level: "" },
  ]

  const mlopsSkills = [
    { name: "Python, SQL & JavaScript", level: "" },
    { name: "FastAPI & REST APIs", level: "" },
    { name: "PostgreSQL, SQLite & SQLAlchemy", level: "" },
    { name: "Docker, Alembic & Pytest", level: "" },
    { name: "PyTorch, TensorFlow & Scikit-learn", level: "" },
    { name: "AWS, GCP, Git, Linux & MCP", level: "" },
  ]

  return (
    <section id="skills" className="py-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Explore My</p>
          <h2 className="text-4xl md:text-5xl font-bold">Technical Skills</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500">
              AI, ML & Language Models
            </h3>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              {genAISkills.map((skill) => (
                <motion.div key={skill.name} variants={item} className="glass p-4 rounded-xl flex items-center gap-4 hover:scale-105 transition-transform">
                  <img src="/assets/checkmark.png" alt="check" className="w-6 h-6 dark:invert opacity-70" />
                  <div>
                    <h4 className="font-semibold">{skill.name}</h4>
                    {skill.level && <p className="text-sm text-muted">{skill.level}</p>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
              Engineering & Infrastructure
            </h3>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              {mlopsSkills.map((skill) => (
                <motion.div key={skill.name} variants={item} className="glass p-4 rounded-xl flex items-center gap-4 hover:scale-105 transition-transform">
                  <img src="/assets/checkmark.png" alt="check" className="w-6 h-6 dark:invert opacity-70" />
                  <div>
                    <h4 className="font-semibold">{skill.name}</h4>
                    {skill.level && <p className="text-sm text-muted">{skill.level}</p>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
