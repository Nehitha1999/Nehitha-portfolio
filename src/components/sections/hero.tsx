import { motion } from 'framer-motion';
import { ArrowRight, Mail, Code2, Layout, Rocket, Sparkles } from 'lucide-react';
import { stats, type Stat } from '@/lib/data';
import { AnimatedCounter, MagneticButton } from '@/components/ui/motion-primitives';

const floatCards = [
  { icon: Code2, label: 'TypeScript', color: 'from-blue-500 to-indigo-500', delay: 0 },
  { icon: Layout, label: 'React', color: 'from-cyan-500 to-teal-500', delay: 0.4 },
  { icon: Rocket, label: 'Vite', color: 'from-fuchsia-500 to-pink-500', delay: 0.8 },
  { icon: Sparkles, label: 'Framer Motion', color: 'from-amber-500 to-orange-500', delay: 1.2 },
];

function parseStatValue(s: Stat): { num: number; suffix: string } {
  const num = parseInt(s.value, 10) || 0;
  return { num, suffix: s.suffix ?? '' };
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] overflow-x-clip px-0 pt-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="relative z-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance & full-time
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="break-words font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Building Beautiful{' '}
            <span className="text-gradient">Frontend Experiences</span>{' '}
            That Users Love
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 space-y-1.5"
          >
            <p className="font-display text-lg font-semibold text-foreground">Hi, I&apos;m Nehitha.</p>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0">
              20-year-old Web Developer passionate about building premium, responsive, and
              high-performance web applications with modern technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <MagneticButton
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex w-full items-center justify-center gap-2 rounded-2xl glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-muted/60 sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {stats.map((s) => {
              const { num, suffix } = parseStatValue(s);
              return (
                <div key={s.label} className="glass rounded-2xl p-3.5 text-center sm:text-left">
                  <div className="font-display text-xl font-bold text-gradient-accent sm:text-2xl">
                    <AnimatedCounter value={num} suffix={suffix} />
                  </div>
                  <div className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:text-xs">
                    {s.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mx-auto block h-[360px] w-full max-w-md sm:h-[410px] lg:h-[460px]"
        >
          <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-2xl" />
          <motion.div
            className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] glass-strong shadow-glow"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="text-center">
              <div className="font-display text-5xl font-bold text-gradient">N</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Web Developer
              </div>
            </div>
          </motion.div>

          {floatCards.map((c, i) => {
            const positions = [
              'left-0 top-4 sm:left-2 sm:top-8',
              'right-0 top-8 sm:right-2 sm:top-12',
              'left-0 bottom-8 sm:left-4 sm:bottom-10',
              'right-0 bottom-12 sm:right-4 sm:bottom-20',
            ];
            return (
              <motion.div
                key={c.label}
                className={`absolute ${positions[i]} z-10 flex max-w-[45%] items-center gap-1.5 rounded-2xl glass-strong px-2 py-2 shadow-premium sm:gap-2.5 sm:px-3.5 sm:py-2.5`}
                animate={{ y: [0, i % 2 === 0 ? -16 : 16, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: c.delay }}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${c.color} text-white sm:h-8 sm:w-8 sm:rounded-xl`}>
                  <c.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold">{c.label}</span>
              </motion.div>
            );
          })}

          <motion.div
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-glow-accent"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '0 -150px' }}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <div className="flex h-9 w-5 justify-center rounded-full border border-border/60 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-primary"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
