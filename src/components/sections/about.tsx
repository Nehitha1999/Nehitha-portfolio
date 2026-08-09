import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { Briefcase, Heart, Target } from 'lucide-react';
import { SectionHeading } from '@/components/ui/motion-primitives';

const pillars = [
  { icon: Heart, title: 'Passion-Driven', text: 'I genuinely love crafting interfaces that feel delightful.' },
  { icon: Target, title: 'Detail-Obsessed', text: 'Pixel-perfect spacing, smooth motion, and accessible by default.' },
  { icon: Briefcase, title: 'Real-World Ready', text: 'Built to scale — clean, reusable, production-grade code.' },
];

export function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading index="01" label="About" title="About" highlight="Me" />

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5 text-base leading-relaxed text-muted-foreground"
          >
            <p>
              I&apos;m <span className="font-semibold text-foreground">Nehitha</span>, a 20-year-old
              passionate Web Developer focused on creating modern, elegant, and user-friendly web
              experiences.
            </p>
            <p>
              I enjoy transforming ideas into beautiful, responsive, and high-performance websites
              using the latest frontend technologies. I pay close attention to UI design, smooth
              interactions, accessibility, and clean code to deliver products that users genuinely
              enjoy using.
            </p>
            <p>
              My goal is to build digital experiences that not only look premium but also provide
              exceptional usability and performance. I work with technologies like React, TypeScript,
              Tailwind CSS and modern web APIs to bring ideas to life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3"
          >
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                className="group flex items-start gap-4 rounded-2xl glass p-4 transition-colors hover:bg-muted/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary transition-transform group-hover:scale-110">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold">{p.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
