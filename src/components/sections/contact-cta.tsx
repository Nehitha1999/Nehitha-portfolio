import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { WHATSAPP_LINK, EMAIL_ADDRESS } from '@/lib/data';
import { Rocket, Calendar } from 'lucide-react';

export function ContactCta() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4">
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
            Looking for a modern, responsive, and premium web application? Let&apos;s turn your ideas
            into reality.
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
            >
              <Rocket className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              Start Your Project
            </a>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="flex w-full items-center justify-center gap-2 rounded-2xl glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-muted/50 sm:w-auto"
            >
              <Calendar className="h-4 w-4" />
              Schedule a Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
