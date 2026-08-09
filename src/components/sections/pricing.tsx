import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { pricingPlans, WHATSAPP_LINK } from '@/lib/data';
import { Check, Sparkles, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function Pricing() {
  const { ref, inView } = useInView();

  return (
    <section id="pricing" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="07"
          label="Pricing"
          title="Simple"
          highlight="Pricing"
          subtitle="Transparent pricing for every project size. No hidden fees — all prices in Indian Rupees."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className={`relative overflow-hidden rounded-[28px] p-6 shadow-premium sm:p-8 glow-border ${
                plan.popular ? 'glass-strong ring-1 ring-primary/40' : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-glow">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </div>
              )}

              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${plan.accent} opacity-0 blur-3xl transition-opacity duration-500 hover:opacity-20`}
              />

              <h3 className="font-display text-lg font-semibold">{plan.name}</h3>

              <div className="mt-4 flex items-baseline gap-1">
                {plan.priceNote && (
                  <span className="text-sm text-muted-foreground">{plan.priceNote} </span>
                )}
                <span className="font-display text-4xl font-extrabold text-gradient">{plan.price}</span>
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {plan.delivery}
              </div>

              <div className="my-6 h-px w-full bg-border/60" />

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/80">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-95 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow'
                    : 'glass text-foreground hover:bg-muted/50'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Custom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <h3 className="font-display text-lg font-semibold">Need something custom?</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Every project is different. Contact me for a personalized quote based on your business
            requirements.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
