import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { services } from '@/lib/data';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="services" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="04"
          label="Services"
          title="Services I"
          highlight="Offer"
          subtitle="Helping businesses establish a strong online presence with modern, responsive, and high-performance web applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl glass-card p-6 shadow-premium glow-border"
            >
              <div
                className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${s.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`}
              />

              <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                <s.icon className="h-6 w-6" />
              </div>

              <h3 className="relative mt-4 font-display text-base font-semibold">{s.title}</h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.description}</p>

              <div className="relative mt-4 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-primary/40 to-accent/40 transition-transform duration-500 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
