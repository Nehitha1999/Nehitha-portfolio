import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { processSteps } from '@/lib/data';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function WorkProcess() {
  const { ref, inView } = useInView();

  return (
    <section id="process" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="05"
          label="Process"
          title="My Work"
          highlight="Process"
          subtitle="A structured approach that turns ideas into polished, production-ready products."
        />

        <div className="relative">
          {/* vertical line for mobile */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-accent/30 to-transparent lg:hidden" />
          {/* horizontal line for desktop */}
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-primary/40 via-accent/30 to-transparent lg:block" />

          <div className="grid gap-6 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-16 lg:pl-0 lg:pt-16"
              >
                {/* node */}
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow lg:left-0 lg:top-0">
                  <step.icon className="h-5 w-5" />
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-base font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
