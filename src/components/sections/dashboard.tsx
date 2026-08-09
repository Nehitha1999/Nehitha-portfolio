import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { dashboardMetrics, dashboardRings } from '@/lib/data';
import { SectionHeading, AnimatedCounter } from '@/components/ui/motion-primitives';
import { Activity } from 'lucide-react';

export function Dashboard() {
  const { ref, inView } = useInView();

  return (
    <section id="dashboard" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="08"
          label="Dashboard"
          title="Performance"
          highlight="Dashboard"
          subtitle="A live view of my skills and project statistics."
        />

        <motion.div
          initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[28px] glass-strong p-6 shadow-premium sm:p-8"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/15 blur-3xl" />

          {/* Project Statistics */}
          <div className="relative mb-6">
            <h3 className="mb-4 font-display text-sm font-semibold">Project Statistics</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dashboardMetrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl glass-card p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${m.accent} text-white shadow-lg`}>
                      <m.icon className="h-5 w-5" />
                    </span>
                    <Activity className="h-4 w-4 text-muted-foreground/40" />
                  </div>
                  <div className="mt-3 font-display text-2xl font-bold text-gradient-accent">
                    <AnimatedCounter value={parseInt(m.value, 10) || 0} suffix={m.suffix ?? ''} />
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="relative rounded-2xl glass-card p-5">
            <h3 className="mb-4 font-display text-sm font-semibold">Skill Proficiency</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {dashboardRings.map((ring, i) => (
                <ProgressRing
                  key={ring.label}
                  value={ring.value}
                  color={ring.color}
                  label={ring.label}
                  delay={i * 0.12}
                  inView={inView}
                />
              ))}
            </div>
          </div>

          {/* tech tags */}
          <div className="relative mt-6 rounded-2xl glass-card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Lenis', 'Shadcn UI', 'REST APIs', 'Recharts', 'Three.js', 'Next.js'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProgressRing({
  value,
  color,
  label,
  delay,
  inView,
}: {
  value: number;
  color: string;
  label: string;
  delay: number;
  inView: boolean;
}) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-24 w-24">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: circumference - (value / 100) * circumference } : {}}
            transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold">
          <AnimatedCounter value={value} suffix="%" />
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
