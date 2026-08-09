import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { hireReasons } from '@/lib/data';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function WhyHireMe() {
  const { ref, inView } = useInView();

  return (
    <section id="why-me" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="09"
          label="Why Hire Me"
          title="Why"
          highlight="Hire Me"
          subtitle="The principles I bring to every project — the difference between a website and an experience."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {hireReasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl glass-card p-5 shadow-premium glow-border"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <r.icon className="h-5 w-5" />
              </div>

              <h3 className="relative mt-3 font-display text-sm font-semibold">{r.title}</h3>
              <p className="relative mt-1 text-xs leading-relaxed text-muted-foreground">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
