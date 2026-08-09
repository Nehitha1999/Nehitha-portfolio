import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';
import {
  WHATSAPP_LINK,
  EMAIL_ADDRESS,
  LINKEDIN_URL,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_AUTO_REPLY_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
} from '@/lib/data';
import { Linkedin, Mail, Send, Loader2, CheckCircle2, AlertCircle, MessageCircle, PartyPopper } from 'lucide-react';
import { SectionHeading } from '@/components/ui/motion-primitives';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'loading' | 'success' | 'error';

const socials = [
  { icon: Mail, label: 'Email', href: `mailto:${EMAIL_ADDRESS}` },
  { icon: Linkedin, label: 'LinkedIn', href: LINKEDIN_URL },
];

export function Contact() {
  const { ref, inView } = useInView();
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !email || !subject || !message) {
      setStatus('error');
      setErrorMsg('Please fill in all fields.');
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      subject,
      message,
      to_email: EMAIL_ADDRESS,
      reply_to: email,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      // Send auto-reply thank-you email to the visitor
      emailjs
        .send(
          EMAILJS_SERVICE_ID,
          EMAILJS_AUTO_REPLY_TEMPLATE_ID,
          { to_name: name, to_email: email, from_name: 'Nehitha' },
          { publicKey: EMAILJS_PUBLIC_KEY },
        )
        .catch(() => {});

      setStatus('success');
      form.reset();
      toast({
        title: 'Thank you! Your message has been sent successfully.',
        description: "I'll get back to you within a few hours.",
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try WhatsApp or email me directly.');
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          index="10"
          label="Contact"
          title="Let's"
          highlight="Work Together"
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative overflow-hidden rounded-[28px] glass-strong p-6 shadow-premium sm:p-10"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            {/* Left - socials + WhatsApp */}
            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-xl font-semibold">Get in touch</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Whether you&apos;re a recruiter, a startup founder, or a freelance client — I&apos;d
                  love to hear about your project.
                </p>
              </div>

              <div className="space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl glass p-3.5 transition-colors hover:bg-muted/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary transition-transform group-hover:scale-110">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium">{s.label}</span>
                  </a>
                ))}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl glass p-3.5 transition-colors hover:bg-emerald-500/10"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 text-white shadow-glow-whatsapp transition-transform group-hover:scale-110">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium">WhatsApp Me</span>
                </a>
              </div>
            </div>

            {/* Right - form */}
            <form onSubmit={onSubmit} className="space-y-4">
              <Field label="Name" name="name" placeholder="Your name" type="text" />
              <Field label="Email" name="email" placeholder="you@example.com" type="email" />
              <Field label="Subject" name="subject" placeholder="What's this about?" type="text" />

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-2xl border border-border/60 bg-background/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-background/60"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed"
              >
                <AnimatePresence mode="wait">
                  {status === 'loading' && (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </motion.span>
                  )}
                  {status === 'success' && (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <PartyPopper className="h-4 w-4" />
                      Message Sent!
                    </motion.span>
                  )}
                  {status === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      Send Message
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span
                      key="error"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <AlertCircle className="h-4 w-4" />
                      Try Again
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {status === 'error' && errorMsg && (
                <p className="text-center text-xs text-destructive">{errorMsg}</p>
              )}

              {/* Success animation */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    className="flex flex-col items-center gap-3 rounded-2xl glass-strong p-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-glow-whatsapp"
                    >
                      <CheckCircle2 className="h-8 w-8" />
                    </motion.div>
                    <p className="text-sm font-medium text-foreground">
                      Thank you! Your message has been sent successfully.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      I&apos;ll get back to you within a few hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-center text-[11px] text-muted-foreground/70">
                Or message me directly on WhatsApp — I usually reply within a few hours.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type,
}: {
  label: string;
  name: string;
  placeholder: string;
  type: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-2xl border border-border/60 bg-background/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-background/60"
      />
    </div>
  );
}
