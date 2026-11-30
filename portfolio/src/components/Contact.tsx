"use client"

import { motion } from "motion/react"

export function Contact() {
  return (
    <section id="contact" className="py-20 min-h-[70vh] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto px-4 w-full flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted uppercase tracking-widest mb-2 font-medium">Get in Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold">Contact Me</h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
          className="glass-card p-8 md:p-10 rounded-[3rem] w-full"
        >
          {/* lg:flex-nowrap + a tighter gap keeps all three on one line on
              desktop; it used to wrap the phone onto a second row. */}
          <div className="flex flex-col lg:flex-row flex-wrap lg:flex-nowrap items-stretch lg:items-center justify-center gap-6 lg:gap-4 xl:gap-8 w-fit max-w-full mx-auto">
            <a href="mailto:umar632708@gmail.com" className="glass-button glass-button--start min-h-16 gap-3 rounded-2xl p-3 hover:scale-[1.02]">
              <div className="glass w-14 h-14 flex items-center justify-center rounded-full shrink-0">
                <img src="/assets/email.png" alt="Email" className="w-7 h-7 object-contain dark:invert" />
              </div>
              <span className="text-[16px] sm:text-lg md:text-xl lg:text-base xl:text-lg font-medium break-all sm:break-normal">umar632708@gmail.com</span>
            </a>

            <a href="https://www.linkedin.com/in/umar-ilyas-b98241336" target="_blank" rel="noreferrer" className="glass-button glass-button--start min-h-16 gap-3 rounded-2xl p-3 hover:scale-[1.02]">
              <div className="glass w-14 h-14 flex items-center justify-center rounded-full shrink-0">
                <img src="/assets/linkedin.png" alt="LinkedIn" className="w-7 h-7 object-contain dark:invert" />
              </div>
              <span className="text-[16px] sm:text-lg md:text-xl lg:text-base xl:text-lg font-medium shrink-0">LinkedIn</span>
            </a>

            <a href="tel:+923104994473" className="glass-button glass-button--start min-h-16 gap-3 rounded-2xl p-3 hover:scale-[1.02]">
              <div className="glass w-14 h-14 flex items-center justify-center rounded-full shrink-0">
                <img src="/assets/call.png" alt="Call" className="w-7 h-7 object-contain dark:invert" />
              </div>
              <span className="text-[16px] sm:text-lg md:text-xl lg:text-base xl:text-lg font-medium shrink-0">+923104994473</span>
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="mt-20 text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-6 px-4">
          {["About", "Experience", "Products", "Projects", "Certifications", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="glass-button rounded-full px-3 py-2 text-sm font-medium">
              {item}
            </a>
          ))}
        </div>
        <p className="text-sm text-muted">Copyright &#169; 2026 Umar Ilyas. All Rights Reserved.</p>
      </footer>
    </section>
  )
}
