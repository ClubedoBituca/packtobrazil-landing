import { externalLinks, site } from '@/config/site'
import { ContactLinks } from './ContactLinks'
import { TrustBadges } from './TrustBadges'
import { ArrowRightIcon, WhatsAppIcon } from './icons'

/**
 * Segunda tela: a ação principal na frente, os outros canais logo abaixo. O
 * convite para o grupo é o único botão cheio e o único com halo; atendimento,
 * site e aplicativo são cartões discretos (`ContactLinks`), para não competir
 * com ele. A descrição e os selos fecham, para quem ainda quer confirmar.
 */
export function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="flex min-h-[65svh] flex-col items-center justify-center px-5 pb-16 sm:pb-20"
    >
      <h2
        id="cta-heading"
        className="text-center font-display text-[1.75rem] font-extrabold tracking-[-0.02em] text-ink sm:text-[2.25rem]"
      >
        Comece agora
      </h2>

      {/* CTA principal. O verde é o do WhatsApp (identidade da plataforma, não da
          marca). `cta-pulse` põe um halo lento em volta, que some no hover e no
          `prefers-reduced-motion`.

          O rótulo cabe em uma linha a partir de 360px: a fonte acompanha a
          largura da tela e a seta só entra no `sm`, onde sobra espaço. Abaixo
          disso, `text-balance` divide em duas linhas parecidas em vez de deixar
          uma palavra sozinha embaixo. */}
      <a
        href={externalLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-pulse group mt-7 flex min-h-[3.75rem] w-full max-w-[27rem] items-center justify-center gap-2 rounded-2xl bg-whats px-3 py-3 text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:translate-y-0 active:scale-[0.98] sm:mt-8 sm:gap-2.5 sm:px-5 sm:min-h-[4rem]"
      >
        <WhatsAppIcon className="size-6 shrink-0" />
        <span className="font-display text-[clamp(0.875rem,4.1vw,1.0625rem)] font-bold leading-tight tracking-[-0.01em] text-center text-balance sm:text-lg">
          Quero participar do grupo ao vivo
        </span>
        <ArrowRightIcon className="hidden size-[18px] shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 sm:block" />
      </a>

      <p className="mt-4 max-w-[27rem] text-center text-sm leading-relaxed text-ink text-balance sm:text-[0.9375rem]">
        Toque para pedir seu convite ao atendimento e acompanhe as compras nas lojas em tempo real.
      </p>

      <ContactLinks className="mt-9 sm:mt-10" />

      <p className="mt-11 max-w-[32ch] text-center text-[0.9375rem] leading-relaxed text-ink-muted text-pretty sm:mt-14 sm:max-w-[46ch] sm:text-lg">
        A {site.name} facilita suas compras nos EUA e envia direto para sua casa. Facilidade e
        conforto em suas mãos.
      </p>

      <TrustBadges className="mt-6 sm:mt-7" />
    </section>
  )
}
