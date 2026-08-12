import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import { projects, type Project } from '@/lib/data';
import { ArrowUpRight, Check, X, FileText, Cpu, Globe } from 'lucide-react';
import { SectionHeading } from '@/components/ui/motion-primitives';

export function Projects() {
  const { ref, inView } = useInView();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          index="03"
          label="Projects"
          title="Featured"
          highlight="Projects"
          subtitle="A selection of premium, production-grade web applications I've designed and built."
        />

        <div className="space-y-16 sm:space-y-24">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              inView={inView}
              onViewCase={() => setSelected(p)}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
  onViewCase,
}: {
  project: Project;
  index: number;
  inView: boolean;
  onViewCase: () => void;
}) {
  const reversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      {/* ambient glow behind entire card */}
      <div
        className="pointer-events-none absolute inset-x-8 top-16 -z-10 h-64 rounded-full opacity-20 blur-[100px] transition-opacity duration-700 group-hover:opacity-40"
        style={{ background: project.accentColor }}
      />

      <div className="relative overflow-hidden rounded-[28px] glass-strong p-5 shadow-premium sm:p-8 glow-border">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">

          {/* ── Screenshot — THE real image, full and uncropped ── */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? 40 : -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.08 + 0.2 }}
            className={reversed ? 'lg:order-2' : ''}
          >
            <ScreenshotCard project={project} />
          </motion.div>

          {/* ── Project info ── */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.08 + 0.3 }}
            className={`flex flex-col justify-start ${reversed ? 'lg:order-1' : ''}`}
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <span className="h-px flex-1 bg-border/60" />
              <span className="rounded-full glass px-3 py-1 text-[11px] font-medium text-muted-foreground">
                {project.category}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {/* technologies */}
            <div className="mt-5">
              <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Cpu className="h-3.5 w-3.5" />
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-xl border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* features */}
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group/btn flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
              >
                <Globe className="h-4 w-4" />
                Live Demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
              <button
                onClick={onViewCase}
                className="flex items-center gap-2 rounded-2xl glass px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted/50"
              >
                <FileText className="h-4 w-4" />
                Case Study
              </button>
            </div>
          </motion.div>
        </div>

        {/* highlights bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.08 + 0.55 }}
          className="mt-8 grid grid-cols-2 gap-2.5 border-t border-border/60 pt-6 sm:grid-cols-3 lg:grid-cols-5"
        >
          {project.highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-2 rounded-xl glass px-3 py-2 text-[11px] font-medium text-foreground/70"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: project.accentColor }}
              />
              {h}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Screenshot card — the real image is the hero, full and uncropped   */
/* ------------------------------------------------------------------ */
function ScreenshotCard({ project }: { project: Project }) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02, rotateX: 1, rotateY: -2 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
      className="relative"
    >
      {/* gradient border */}
      <div
        className="rounded-[24px] p-[2px]"
        style={{
          background: `linear-gradient(135deg, ${project.accentColor} 0%, transparent 45%, hsl(var(--accent) / 0.6) 100%)`,
        }}
      >
        <div className="overflow-hidden rounded-[22px] glass-strong shadow-premium">
          {!hasError ? (
            <img
              src={project.screenshot}
              alt={`${project.title} ��� full homepage`}
              loading="lazy"
              onError={() => setHasError(true)}
              className="block h-auto max-h-[32rem] w-full object-contain object-top transition-transform duration-700 hover:scale-[1.03]"
              style={{ aspectRatio: 'auto' }}
            />
          ) : (
            <FallbackMockup project={project} />
          )}

          {/* bottom reflection */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/50 to-transparent" />
        </div>
      </div>

      {/* bottom glow under frame */}
      <div
        className="pointer-events-none absolute -inset-x-4 -bottom-4 -z-10 h-20 rounded-full opacity-30 blur-2xl"
        style={{ background: project.accentColor }}
      />
    </motion.div>
  );
}

/* Fallback — only shown if image fails */
function FallbackMockup({ project }: { project: Project }) {
  const shimmer = 'animate-pulse rounded-lg bg-white/8';
  return (
    <div
      className="flex flex-col gap-3 p-6"
      style={{
        aspectRatio: '16 / 10',
        background: `radial-gradient(ellipse at 30% 20%, ${project.accentColor}28, transparent 60%), hsl(var(--card))`,
      }}
    >
      <div className={`h-6 w-40 ${shimmer}`} />
      <div className={`h-10 w-3/4 ${shimmer}`} />
      <div className={`h-3 w-full ${shimmer}`} />
      <div className={`h-3 w-5/6 ${shimmer}`} />
      <div className="mt-2 flex gap-3">
        <div className={`h-8 w-28 rounded-full ${shimmer}`} style={{ background: project.accentColor, opacity: 0.7 }} />
        <div className={`h-8 w-24 rounded-full ${shimmer}`} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Case study modal                                                    */
/* ------------------------------------------------------------------ */
function CaseStudyModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />

          <motion.div
            className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-[28px] glass-strong p-6 shadow-premium sm:p-8"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl glass transition-colors hover:bg-muted/60"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {/* full screenshot in modal */}
            <div
              className="mb-6 overflow-hidden rounded-2xl p-[2px]"
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}60, transparent 50%)`,
              }}
            >
              <img
                src={project.screenshot}
                alt={`${project.title} full homepage`}
                className="block w-full rounded-xl object-cover object-top"
                style={{ aspectRatio: '16 / 10' }}
                onError={(e) => { (e.target as HTMLImageElement).parentElement!.style.display = 'none'; }}
              />
            </div>

            <div className="mb-6 flex items-center gap-3">
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-glow"
                style={{ background: `linear-gradient(135deg, ${project.accentColor}, hsl(var(--accent)))` }}
              >
                {project.emoji}
              </span>
              <div>
                <h3 className="font-display text-xl font-bold sm:text-2xl">{project.title}</h3>
                <p className="text-sm text-muted-foreground">{project.category}</p>
              </div>
            </div>

            <div className="space-y-6">
              <CaseSection title="Overview" text={project.caseStudy.overview} />
              <div className="grid gap-6 sm:grid-cols-2">
                <CaseSection title="Problem" text={project.caseStudy.problem} />
                <CaseSection title="Solution" text={project.caseStudy.solution} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <CaseSection title="Research" text={project.caseStudy.research} />
                <CaseSection title="Planning" text={project.caseStudy.planning} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <CaseSection title="UI Design" text={project.caseStudy.uiDesign} />
                <CaseSection title="Development" text={project.caseStudy.development} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <CaseSection title="Challenges" text={project.caseStudy.challenges} />
                <CaseSection title="Results" text={project.caseStudy.results} />
              </div>
              <div>
                <h4 className="mb-2 font-display text-sm font-semibold text-foreground/90">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.caseStudy.technologies.map((t) => (
                    <span key={t} className="rounded-xl border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-border/60 pt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
                >
                  <Globe className="h-4 w-4" />
                  Visit Website
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseSection({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h4 className="mb-1.5 font-display text-sm font-semibold text-foreground/90">{title}</h4>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
