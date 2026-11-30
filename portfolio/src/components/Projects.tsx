"use client"

import { motion } from "motion/react"

export function Projects() {
  const projects = [
    {
      title: "MiroFish MCP Integration",
      stack: "Python • Model Context Protocol • AI Agents",
      desc: "Integrated MiroFish simulation workflows into an MCP server for compatible AI assistants, including tool interfaces, simulation execution, task tracking, graph identifiers, and lifecycle management."
    },
    {
      title: "Legal Case Research Agent",
      stack: "FastAPI • Next.js • LangChain • FAISS • pgvector",
      desc: "Built a RAG-powered legal research assistant that retrieves and synthesizes case information from document collections. Hybrid vector search, source citations, and grounding checks improve answer traceability; the Dockerized API includes authentication, rate limiting, and automated tests."
    },
    {
      title: "Portable Cognitive Memory",
      stack: "FastAPI • React • Three.js • SQLite • LLM APIs",
      desc: "Created a local-first knowledge system that organizes information into a connected graph. An interactive React and Three.js interface supports graph exploration, while SQLite persistence and multiple LLM providers power flexible knowledge retrieval."
    },
    {
      title: "Multimodal Semantic Search",
      stack: "CLIP • FAISS • Transformers • Scikit-learn",
      desc: "Developed text-to-image and image-to-image retrieval using CLIP embeddings and FAISS. Explored Product Quantization for efficient vector search and compared transformer-based and traditional machine learning approaches for classification."
    }
  ]

  return (
    <section id="projects" className="py-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">A Few More</p>
          <h2 className="text-4xl md:text-5xl font-bold">Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-4">
                {project.stack}
              </p>
              <p className="text-sm leading-relaxed opacity-90 flex-grow">
                {project.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
