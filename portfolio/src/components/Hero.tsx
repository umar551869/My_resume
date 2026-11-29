"use client"

import { HeroSection44 } from "@/components/ui/shadcn-studio-hero-section-44"

export function Hero() {
  return (
    <div id="profile">
      <HeroSection44
        greetings={["Hello", "Assalamu alaikum"]}
        name="Muhammad Umar Ilyas"
        role="AI/ML Engineer · Generative AI & NLP"
        description="I build practical AI systems across retrieval, language, and multimodal workflows, with a focus on reliable outputs and secure access to information."
        availabilityLabel="AI/ML Engineer · Lahore, Pakistan"
        profileImage="/assets/badge-profile.jpeg"
        downloadAction={{ label: "View résumé", href: "/assets/resume.pdf" }}
        connectAction={{ label: "Get in touch", href: "#contact" }}
        className="scroll-mt-24"
      />
    </div>
  )
}
