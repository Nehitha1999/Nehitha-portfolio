import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { skillCategories } from '@/lib/data';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="02"
          label="Tech Stack"
          title="My"
          highlight="Tech Stack"
          subtitle="The tools and technologies I use to bring ideas to life — from first pixel to production."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl glass-card p-6 shadow-premium transition-colors hover:bg-muted/30 glow-border"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${cat.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
              />

              <div className="relative flex items-center gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent} text-white shadow-lg`}>
                  <cat.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
              </div>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
