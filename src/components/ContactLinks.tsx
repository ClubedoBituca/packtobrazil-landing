import type { ComponentType, SVGProps } from 'react'
import { externalLinks } from '@/config/site'
import {
  AndroidIcon,
  AppleIcon,
  ChevronRightIcon,
  PhoneIcon,
  ShoppingBagIcon,
  WhatsAppIcon,
} from './icons'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const channels = [
  {
    href: externalLinks.whatsapp,
    icon: WhatsAppIcon,
    title: 'Falar com nosso atendimento',
    text: 'Tire suas dúvidas sobre como comprar, valores e envio para o Brasil',
  },
  {
    href: externalLinks.shop,
    icon: ShoppingBagIcon,
    title: 'Conheça nosso site',
    text: 'Veja os grupos abertos e compre no seu tempo, direto pelo carrinho',
  },
]

const stores = [
  { href: externalLinks.appStoreIos, icon: AppleIcon, label: 'iPhone' },
  { href: externalLinks.appStoreAndroid, icon: AndroidIcon, label: 'Android' },
]

const card = 'rounded-2xl border border-hairline/15 bg-surface-raised p-3.5 shadow-card sm:p-4'

const interactive =
  'transition duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.98]'

/**
 * Ícone, título e apoio. O `min-w-0 flex-1` faz a coluna de texto ceder antes de
 * empurrar o ícone ou a seta para fora do cartão; o título encolhe um pouco com
 * a tela para continuar em uma linha nos celulares comuns.
 */
function CardContent({ icon: Icon, title, text }: { icon: Icon; title: string; text: string }) {
  return (
    <>
      <span className="grid size-9 shrink-0 min-[375px]:size-10 place-items-center rounded-xl bg-accent/12 text-accent sm:size-11">
        <Icon className="size-[22px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[clamp(0.8125rem,3.75vw,1rem)] font-bold leading-snug tracking-[-0.01em] text-ink">
          {title}
        </span>
        <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted text-pretty sm:text-sm">
          {text}
        </span>
      </span>
    </>
  )
}

/** Canais secundários: atendimento, site de compras e aplicativo. */
export function ContactLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex w-full max-w-[27rem] flex-col gap-3 ${className}`}>
      {channels.map(({ href, ...content }) => (
        <li key={content.title}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-2.5 min-[375px]:gap-3 ${card} ${interactive}`}
          >
            <CardContent {...content} />
            <ChevronRightIcon className="-mr-1 size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}

      <li className={card}>
        <div className="flex items-center gap-2.5 min-[375px]:gap-3">
          <CardContent
            icon={PhoneIcon}
            title="Baixe nosso aplicativo"
            text="Faça seu cadastro e tenha a Pack to Brazil no seu celular"
          />
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {stores.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Baixar o aplicativo para ${label}`}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border border-hairline/40 font-display text-[0.9375rem] font-bold text-ink ${interactive}`}
            >
              <Icon className="size-5 shrink-0" />
              {label}
            </a>
          ))}
        </div>
      </li>
    </ul>
  )
}
