import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react"

type SharedProps = {
  children: ReactNode
  variant?: "default" | "accent"
  className?: string
}

type LinkProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type NativeButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

/** Glass pill with the layered rim and light-sheen treatment from 21st.dev's Sheen Pill Button. */
export function SheenPillButton(props: LinkProps | NativeButtonProps) {
  const { children, variant = "default", className = "", ...rest } = props
  const classes = `glass-button ${variant === "accent" ? "glass-button--accent" : ""} ${className}`.trim()
  const layers = <><span className="glass-button__sheen" aria-hidden="true" /><span className="glass-button__rim" aria-hidden="true" />{children}</>

  if ("href" in props && props.href) {
    return <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={props.href} className={classes}>{layers}</a>
  }

  return <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={classes}>{layers}</button>
}
