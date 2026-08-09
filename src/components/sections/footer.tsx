import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { Heart, ArrowUp, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { navLinks, WHATSAPP_LINK, EMAIL_ADDRESS, LINKEDIN_URL } from '@/lib/data';

const ctaButtons = [
  { label: 'Hire Me', href: '#contact', icon: ArrowUp, primary: true },
  { label: 'WhatsApp', href: WHATSAPP_LINK, icon: MessageCircle, primary: false },
  { label: 'Email', href: `mailto:${EMAIL_ADDRESS}`, icon: Mail, primary: false },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: Linkedin, primary: false },
];

export function Footer() {
  const { ref, inView } = useInView();
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer ref={ref} className="relative py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[28px] glass-strong p-8 text-center shadow-premium sm:p-14"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />

          {/* animated gradient divider */}
          <div className="relative mx-auto mb-8 h-px w-full max-w-md bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">Amazing Together</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Ready to bring your vision to life? Let&apos;s create a premium web experience that sets
            you apart.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            {ctaButtons.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target={btn.href.startsWith('http') ? '_blank' : undefined}
                rel={btn.href.startsWith('http') ? 'noreferrer' : undefined}
                onClick={(e) => {
                  if (btn.href.startsWith('#')) {
                    e.preventDefault();
                    go(btn.href);
                  }
                }}
                className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95 ${
                  btn.primary
                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow'
                    : 'glass text-foreground hover:bg-muted/50'
                }`}
              >
                <btn.icon className="h-4 w-4" />
                {btn.label}
              </a>
            ))}
          </div>

          {/* back to top */}
          <button
            onClick={() => go('#home')}
            className="relative mx-auto mt-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow transition-transform hover:scale-110 active:scale-95"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </motion.div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 fill-red-500 text-red-500" /> by Nehitha
          </div>
          <p className="text-xs text-muted-foreground/70">© 2026 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
