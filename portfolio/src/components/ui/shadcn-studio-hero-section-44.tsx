'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRightIcon } from 'lucide-react'

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')

const focusRing =
  'focus-visible:ring-ring/60 focus-visible:border-ring outline-none focus-visible:ring-[3px]'

/**
 * The badge pulls in three, drei and rapier (plus a WASM physics core), so it
 * is loaded only in the browser and only once the rest of the hero is up.
 * ssr:false is legal here because this module is a Client Component.
 */
const IdCard = dynamic(() => import('./id-badge'), {
  ssr: false,
  loading: () => null
})
/* -------------------------------------------------------------------------- */
/*                               Greeting rotator                             */
/* -------------------------------------------------------------------------- */

const GreetingWord = ({ greetings, intervalMs = 2400 }: { greetings: string[]; intervalMs?: number }) => {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || greetings.length < 2) return
    const timer = setInterval(() => setIndex(prev => (prev + 1) % greetings.length), intervalMs)
    return () => clearInterval(timer)
  }, [greetings.length, intervalMs, reduceMotion])

  return (
    <>
      <span className="sr-only">{greetings[0]}</span>
      <span aria-hidden="true" className="mr-2 inline-grid overflow-hidden align-bottom">
        {greetings.map(word => (
          <span key={word} className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {word}
          </span>
        ))}

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={greetings[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="col-start-1 row-start-1 inline-block whitespace-nowrap"
          >
            {greetings[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*                                  Marquee                                   */
/* -------------------------------------------------------------------------- */

const MARQUEE_REPEAT = 4
const MARQUEE_GAP_REM = 2

const LogoMarquee = ({ logos, durationSeconds = 25 }: { logos: BrandLogo[]; durationSeconds?: number }) => (
  <div
    className="group flex overflow-hidden p-3"
    style={{ gap: `${MARQUEE_GAP_REM}rem` }}
    role="group"
    aria-label="Technology stack"
  >
    <style>{`@keyframes hero-section-44-marquee{from{transform:translateX(0)}to{transform:translateX(calc(-100% - ${MARQUEE_GAP_REM}rem))}}@media (prefers-reduced-motion:reduce){.hero-section-44-marquee{animation:none!important}}`}</style>
    {Array.from({ length: MARQUEE_REPEAT }, (_, copy) => (
      <div
        key={copy}
        aria-hidden={copy > 0 || undefined}
        className="hero-section-44-marquee flex shrink-0 justify-around group-hover:[animation-play-state:paused]"
        style={{
          gap: `${MARQUEE_GAP_REM}rem`,
          animation: `hero-section-44-marquee ${durationSeconds}s linear infinite`,
          willChange: 'transform'
        }}
      >
        {logos.map((logo, index) => (
          <div key={`${logo.image}-${index}`} className="bg-muted/70 backdrop-blur-sm flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-xl border border-white/10 shadow-sm">
            <img
              src={logo.image}
              alt={copy === 0 ? logo.name : ''}
              loading="lazy"
              className="size-8 sm:size-10 object-contain grayscale opacity-80 transition-opacity hover:opacity-100"
            />
          </div>
        ))}
      </div>
    ))}
  </div>
)

/* -------------------------------------------------------------------------- */
/*                                 Hero section                               */
/* -------------------------------------------------------------------------- */

export type BrandLogo = {
  image: string
  name: string
}

export type ActionLink = {
  label: string
  href: string
}

export type HeroSection44Props = {
  greetings?: string[]
  name?: string
  role?: string
  description?: ReactNode
  availabilityLabel?: string
  profileImage?: string
  downloadAction?: ActionLink
  connectAction?: ActionLink
  department?: string
  idNumber?: string
  brandLogos?: BrandLogo[]
  className?: string
}

const CDN_BASE = 'https://cdn.shadcnstudio.com/ss-assets/template/landing-page/zolt'

const DEFAULT_BRAND_LOGOS: BrandLogo[] = Array.from({ length: 20 }, (_, index) => {
  const position = String(index + 1).padStart(2, '0')
  return { image: `${CDN_BASE}/logo-${position}.png`, name: `Tech stack logo ${position}` }
})

export const HeroSection44 = ({
  greetings = ['Hello', 'Assalamu alaikum', 'Hola', 'Bonjour'],
  name = 'Muhammad Umar Ilyas',
  role = 'AI/ML Engineer · Generative AI & NLP',
  description = 'I build practical AI systems across retrieval, language, and multimodal workflows, with a focus on reliable outputs and secure access to information.',
  availabilityLabel = 'AI/ML Engineer · Lahore, Pakistan',
  profileImage = '/assets/badge-profile.jpeg',
  downloadAction = { label: 'View résumé', href: '/assets/resume.pdf' },
  connectAction = { label: 'Get in touch', href: '#contact' },
  department = 'FAST-NUCES // AI LAB',
  idNumber = 'MUI-FAST-2026',
  brandLogos = DEFAULT_BRAND_LOGOS,
  className
}: HeroSection44Props) => {
  const slotRef = useRef<HTMLDivElement>(null)

  return (
    <section className={cn('relative w-full overflow-x-clip pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16', className)}>
      {/*
        Badge layer. Spans the whole hero so the card can swing well past its
        resting slot without being clipped. pointer-events-none keeps the text
        and buttons underneath clickable; the card's own grab-handle opts back
        in. Absolute (not fixed) so it scrolls with the page on the compositor
        rather than being re-synced on the main thread.
      */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <IdCard
          frontImage={profileImage}
          name={name}
          role={role}
          department={department}
          idNumber={idNumber}
          slotRef={slotRef}
          className="h-full w-full"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
            <span className="glass inline-flex h-8 w-fit items-center gap-2 rounded-full px-3.5 text-xs font-semibold tracking-wide text-foreground">
              <span className="relative inline-flex size-2" aria-hidden="true">
                <span className="bg-emerald-400 absolute -inset-0.5 rounded-full opacity-75 motion-safe:animate-ping" />
                <span className="bg-emerald-500 relative inline-flex size-2 rounded-full" />
              </span>
              {availabilityLabel}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-tight leading-[1.1] text-foreground">
              <GreetingWord greetings={greetings} />
              <br className="hidden sm:inline" />
              I am <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">{name}</span> 👋🏻
            </h1>

            <p className="text-muted-foreground text-lg sm:text-xl lg:text-2xl font-medium tracking-tight">
              {role}
            </p>

            <p className="text-muted-foreground/90 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href={downloadAction.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'glass-button min-h-[46px] rounded-full px-6 text-sm sm:text-base font-semibold shadow-md active:scale-95 transition-transform',
                  focusRing
                )}
              >
                {downloadAction.label}
              </a>

              <a
                href={connectAction.href}
                className={cn(
                  'glass-button glass-button--accent group min-h-[46px] rounded-full px-6 text-sm sm:text-base font-semibold shadow-md active:scale-95 transition-transform flex items-center gap-2',
                  focusRing
                )}
              >
                <span>{connectAction.label}</span>
                <ArrowRightIcon className="size-4.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/*
            Resting slot for the badge. Empty on purpose: it only reserves
            layout space, and the camera parks the card over its centre. Keeps
            the text column's position identical to the old in-grid canvas.
          */}
          <div className="lg:col-span-5 flex w-full justify-center items-center">
            <div
              ref={slotRef}
              aria-hidden="true"
              className="h-[440px] w-full max-w-sm sm:h-[500px] sm:max-w-md lg:h-[600px] lg:max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Marquee Banner */}
      <div className="relative mx-auto mt-12 sm:mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-1 w-16 bg-gradient-to-r to-transparent sm:w-28" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-1 w-16 bg-gradient-to-l to-transparent sm:w-28" />
        <div className="mx-auto w-full overflow-hidden">
          <LogoMarquee logos={brandLogos} />
        </div>
      </div>
    </section>
  )
}

export { IdCard }
export default HeroSection44
