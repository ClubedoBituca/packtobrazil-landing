import type { SVGProps } from 'react'

/**
 * Ícones inline em `currentColor`, decorativos por padrão (`aria-hidden`).
 * Evita adicionar uma biblioteca de ícones só para esta landing page.
 */
type IconProps = SVGProps<SVGSVGElement>

const base = {
  'aria-hidden': true,
  focusable: false as const,
  xmlns: 'http://www.w3.org/2000/svg',
}

export function WhatsAppIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M12.04 2.5c-5.23 0-9.48 4.24-9.48 9.47 0 1.67.44 3.3 1.27 4.74L2.5 21.5l4.94-1.29a9.44 9.44 0 0 0 4.6 1.18h.01c5.22 0 9.47-4.25 9.47-9.48a9.42 9.42 0 0 0-2.77-6.7 9.4 9.4 0 0 0-6.7-2.71Zm0 17.32h-.01a7.86 7.86 0 0 1-4-1.1l-.29-.16-2.93.77.78-2.86-.19-.3a7.83 7.83 0 0 1-1.2-4.2 7.88 7.88 0 0 1 13.45-5.56 7.8 7.8 0 0 1 2.3 5.57c0 4.34-3.54 7.84-7.91 7.84Zm4.32-5.87c-.24-.12-1.48-.73-1.71-.81-.23-.09-.4-.13-.56.12-.17.24-.65.8-.8.97-.14.16-.29.18-.53.06a6.4 6.4 0 0 1-1.9-1.17 7.1 7.1 0 0 1-1.3-1.63c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.12-.54-1.35-.75-1.84-.19-.47-.39-.4-.53-.41h-.48c-.16 0-.42.06-.64.3-.22.24-.84.83-.84 2.02 0 1.2.86 2.35.98 2.51.12.16 1.68 2.65 4.09 3.62.57.25 1.02.4 1.37.5.57.19 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}

export function ArrowRightIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M4.5 12.5 9.5 17.5 19.5 7" />
    </svg>
  )
}

/** Bandeira dos EUA simplificada. */
export function UsFlagIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} viewBox="0 0 24 16" className={className} {...props}>
      <rect width="24" height="16" fill="#c8102e" />
      <g fill="#fff">
        <rect y="1.23" width="24" height="1.23" />
        <rect y="3.69" width="24" height="1.23" />
        <rect y="6.15" width="24" height="1.23" />
        <rect y="8.62" width="24" height="1.23" />
        <rect y="11.08" width="24" height="1.23" />
        <rect y="13.54" width="24" height="1.23" />
      </g>
      <rect width="10.5" height="8.62" fill="#0a3161" />
      <g fill="#fff">
        <circle cx="2.2" cy="2.1" r="0.62" />
        <circle cx="5.25" cy="2.1" r="0.62" />
        <circle cx="8.3" cy="2.1" r="0.62" />
        <circle cx="3.7" cy="4.3" r="0.62" />
        <circle cx="6.75" cy="4.3" r="0.62" />
        <circle cx="2.2" cy="6.5" r="0.62" />
        <circle cx="5.25" cy="6.5" r="0.62" />
        <circle cx="8.3" cy="6.5" r="0.62" />
      </g>
    </svg>
  )
}

/** Bandeira do Brasil simplificada. */
export function BrFlagIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} viewBox="0 0 24 16" className={className} {...props}>
      <rect width="24" height="16" fill="#009c3b" />
      <path d="M12 1.6 22.4 8 12 14.4 1.6 8Z" fill="#ffdf00" />
      <circle cx="12" cy="8" r="3.3" fill="#002776" />
      <path d="M8.9 6.9a9 9 0 0 1 6.2 2.4" stroke="#fff" strokeWidth="0.9" fill="none" />
    </svg>
  )
}

export function PlayIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M9 6.2 18.4 12 9 17.8Z" />
    </svg>
  )
}

/** Alto-falante cortado: o vídeo está tocando mudo e o clique devolve o som. */
export function SoundOffIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M11 5 6.5 8.75H3.5v6.5h3L11 19Z" fill="currentColor" />
      <path d="m16 9.5 4.5 5M20.5 9.5 16 14.5" />
    </svg>
  )
}

/** Ícone do botão de tema quando a página está clara (leva para o escuro). */
export function MoonIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  )
}

/** Ícone do botão de tema quando a página está escura (leva para o claro). */
export function SunIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.22 4.22l1.56 1.56M18.22 18.22l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.22 19.78l1.56-1.56M18.22 5.78l1.56-1.56" />
    </svg>
  )
}


export function ChevronRightIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  )
}

export function ShoppingBagIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M6.5 3h11L20.5 7v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7ZM3.5 7h17M15.5 11a3.5 3.5 0 0 1-7 0" />
    </svg>
  )
}

export function PhoneIcon({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM11.5 18h1" />
    </svg>
  )
}

/** Maçã da App Store. */
export function AppleIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  )
}

/** Robô do Android. */
export function AndroidIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M17.6 9.48l1.84-3.18a.4.4 0 0 0-.69-.4l-1.87 3.23a11.4 11.4 0 0 0-9.76 0L5.25 5.9a.4.4 0 0 0-.69.4L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  )
}
