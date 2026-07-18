'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import SocialFlipButton from '@/components/social-flip-button';
import { CylinderCarousel } from '@/components/cylinder-carousel';
import { DiagonalCarousel } from '@/components/diagonal-carousel';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MoveRight,
  Trophy,
  Download,
} from 'lucide-react';

const floatingLabels = ['Software Engineer', 'AI Engineer', 'Full Stack Developer', 'Cloud Engineer', 'Product Builder'];
const aboutLines = ['> Hello World.', '> I\'m Shivam Roy.', '> I build AI Products.', '> I love solving real-world problems.'];
const skillImages = [
  { src: '/skills/CSS.webp', alt: 'CSS' },
  { src: '/skills/GithubCopilot.webp', alt: 'GitHub Copilot' },
  { src: '/skills/html.png', alt: 'HTML' },
  { src: '/skills/Java.png', alt: 'Java' },
  { src: '/skills/JS.webp', alt: 'JavaScript' },
  { src: '/skills/MicrosoftAzure.webp', alt: 'Microsoft Azure' },
  { src: '/skills/Next.webp', alt: 'Next.js' },
  { src: '/skills/Python.webp', alt: 'Python' },
  { src: '/skills/React.webp', alt: 'React' },
  { src: '/skills/tailwind.png', alt: 'Tailwind CSS' },
];

const certifications = [
  { src: '/certifications/aws-certified-ai-practitioner.png', title: 'AWS Certified AI Practitioner' },
  { src: '/certifications/Azure_AI_Apps_And_Developer_Associate.png', title: 'Azure AI Apps & Developer Associate' },
  { src: '/certifications/Azure_AI_Engineer_Associate.png', title: 'Azure AI Engineer Associate' },
  { src: '/certifications/Endpoint_Administrator_Associate.png', title: 'Endpoint Administrator Associate' },
  { src: '/certifications/Gemini_Enterprise_Development.png', title: 'Gemini Enterprise Development' },
  { src: '/certifications/GitHub_Copilot.png', title: 'GitHub Copilot' },
  { src: '/certifications/SQL_AI_Developer_Associate.png', title: 'SQL AI Developer Associate' },
];

const projects = [
  {
    title: 'Enterprise Digital COO',
    description: 'An AI operations partner that turns enterprise data into real-time insights, smarter decisions, proactive risk alerts, and coordinated action across teams.',
    stack: ['Next.js', 'AI', 'Enterprise Automation'],
    image: '/projects/enterprise-digital-coo.png',
    github: 'https://github.com/Ninjaboy249/Enterprise-Digital-COO',
    demo: 'https://enterprise-digital-coo.vercel.app/',
  },
  {
    title: 'AI DJ Studio',
    description: 'An intelligent DJ deck experience for exploring tracks, shaping mixes, and creating energetic transitions through an AI-assisted studio workflow.',
    stack: ['React', 'Next.js', 'LangChain'],
    image: '/projects/ai-dj-studio.png',
    github: 'https://github.com/Ninjaboy249/AI-DJ-STUDIO-APP',
    demo: 'https://ai-dj-studio-app.vercel.app/',
  },
];

const timelineItems = [
  { title: 'Education', body: 'Bachelors in Computer Science with a focus on intelligent systems.' },
  { title: 'Internship', body: 'Built cloud-first applications and automation experiences for live clients.' },
  { title: 'HCLTech', body: 'Contributed to enterprise-grade services and modern engineering practices.' },
  { title: 'Engineering Growth', body: 'Built AI-native products while learning through demanding real-world constraints.' },
  { title: 'Certifications', body: 'Expanded expertise across architecture, security, and AI platforms.' },
  { title: 'Projects', body: 'Delivered impactful products that balance technical depth with product clarity.' },
];

function FadeIn({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }} animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 32, filter: 'blur(10px)' }} transition={{ duration: 0.7, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  );
}

function ScrollSequenceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const frameCount = 180;
    let animationFrame = 0;

    const drawFrame = (index: number) => {
      const image = imagesRef.current[index];
      if (!image?.complete || !image.naturalWidth) return;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      context.clearRect(0, 0, width, height);
      context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
    };

    const updateFrame = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      frameRef.current = Math.min(frameCount - 1, Math.round(progress * (frameCount - 1)));
      drawFrame(frameRef.current);
    };

    const requestUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateFrame);
    };

    imagesRef.current = Array.from({ length: frameCount }, (_, index) => {
      const image = new Image();
      image.src = `/frames/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;
      if (index === 0) image.onload = updateFrame;
      return image;
    });

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateFrame();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-[#050505]" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,5,12,0.76)_0%,rgba(3,5,12,0.34)_48%,rgba(3,5,12,0.58)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,12,0.24)_0%,rgba(3,5,12,0.42)_55%,rgba(3,5,12,0.78)_100%)]" />
    </div>
  );
}

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [typedIndex, setTypedIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const line = aboutLines[typedIndex];
    if (!line) return;
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length < line.length) {
        setDisplayText(line.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === line.length) {
        setTimeout(() => setIsDeleting(true), 900);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setTypedIndex((prev) => (prev + 1) % aboutLines.length);
      }
    }, isDeleting ? 40 : 90);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typedIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.5 });
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const spotlightStyle = useMemo(() => ({
    transform: `translate(${mousePosition.x - 220}px, ${mousePosition.y - 220}px)`,
  }), [mousePosition]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setIsSubmitted(false);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send your message.');
      form.reset();
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-slate-100">
      <ScrollSequenceBackground />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute bottom-[-15%] right-[-8%] h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(114,245,255,0.05),transparent_35%)]" />
        <div className="absolute inset-0 opacity-40" style={spotlightStyle}>
          <div className="h-44 w-44 rounded-full border border-cyan-300/30 bg-cyan-300/10 blur-3xl" />
        </div>
      </div>

      <div className="pointer-events-none fixed inset-0 z-0">
        {Array.from({ length: 30 }).map((_, index) => (
          <span key={index} className="absolute h-1 w-1 rounded-full bg-cyan-300/70" style={{ top: `${8 + (index * 3) % 85}%`, left: `${5 + (index * 7) % 90}%`, animation: 'float 4s ease-in-out infinite', animationDelay: `${index * 0.12}s` }} />
        ))}
      </div>

      <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-full border border-white/15 bg-black/20 px-4 py-3 shadow-lg backdrop-blur-md sm:px-6">
        <nav className="flex items-center justify-between gap-4" aria-label="Main navigation">
          <a href="#top" className="shrink-0 font-semibold tracking-wide text-white">SR.</a>
          <div className="flex items-center gap-4 overflow-x-auto text-xs text-slate-200 sm:gap-6 sm:text-sm">
            <a href="#about" className="transition hover:text-cyan-200">About</a>
            <a href="#skills" className="transition hover:text-cyan-200">Skills</a>
            <a href="#projects" className="transition hover:text-cyan-200">Projects</a>
            <a href="#timeline" className="transition hover:text-cyan-200">Journey</a>
            <a href="#contact" className="transition hover:text-cyan-200">Contact</a>
          </div>
        </nav>
      </header>

      <section id="top" ref={heroRef} className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20 sm:px-10 lg:px-20">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(114,245,255,0.06),transparent)]" />
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-12">
          <div className="max-w-2xl">
            <p className="mb-6 text-sm uppercase tracking-[0.4em] text-cyan-200/70">Portfolio / 2026</p>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">Shivam Roy</h1>
            <p className="mt-6 text-xl text-slate-200 sm:text-2xl">Designing intelligent products with a creative edge.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="group relative inline-flex items-center gap-3 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-6 py-3 text-sm font-medium text-cyan-100 transition duration-300 hover:scale-105 hover:shadow-cyber">
                <span>Launch Experience</span>
                <MoveRight className="transition group-hover:translate-x-1" />
              </a>
              <a href="#projects" className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-medium text-slate-100 transition duration-300 hover:scale-105">
                Explore Work
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {floatingLabels.map((label, index) => (
                <motion.span key={label} initial={{ opacity: 0, y: 10 }} animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ delay: index * 0.24, duration: 0.5 }} className="rounded-full border border-cyan-400/20 bg-white/10 px-4 py-2 text-sm text-cyan-100/90">
                  {label}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="hidden w-[28rem] self-end border-l border-cyan-300/50 p-6 lg:block">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Scroll to explore</p>
            <p className="mt-3 text-lg text-white">180 frames move with your journey.</p>
            <div className="mt-5 h-px w-full bg-gradient-to-r from-cyan-300/70 via-fuchsia-400/40 to-transparent" />
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-black/15 p-8 backdrop-blur-sm sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-200/70">About</p>
              <div className="min-h-[180px] font-mono text-2xl leading-relaxed text-cyan-100 sm:text-3xl">
                <span>{displayText}</span>
                <span className="ml-1 animate-pulse text-cyan-300">|</span>
              </div>
            </div>
            <div className="space-y-6 text-lg leading-8 text-slate-300">
              <p>Shivam builds AI-driven products that merge thoughtful systems design with elegant user experiences, always focused on real-world impact.</p>
              <p>From cloud architectures to polished interfaces, each project is shaped by performance, accessibility, and a strong sense of narrative.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="skills" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Skills</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Skills &amp; technologies</h2>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/10 p-4 backdrop-blur-sm sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(114,245,255,0.1),transparent_50%)]" />
            <div className="relative">
              <CylinderCarousel images={skillImages} animationDuration={36} cardWidth={190} />
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="certifications" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-black/15 p-8 backdrop-blur-sm sm:p-12">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Certifications</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Credentials &amp; certifications</h2>
            </div>
            <a href="/Shivam_Resume.pdf" download="Shivam_Roy_Resume.pdf" className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:scale-105 hover:bg-cyan-400/15">
              <Download className="h-4 w-4" /> Download resume
            </a>
          </div>
          <div className="relative h-[34rem] overflow-hidden rounded-[1.8rem] border border-white/10 bg-black/25 shadow-[0_0_60px_rgba(114,245,255,0.08)] sm:h-[38rem]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(114,245,255,0.12),transparent_58%)]" />
            <DiagonalCarousel items={certifications} defaultActiveIndex={0} loop slideSize={320} rotationStep={12} verticalStep={82} inactiveScale={0.72} imageClassName="border border-white/15 bg-white shadow-[0_18px_70px_rgba(0,0,0,0.5)]" labelClassName="rounded-full border border-cyan-300/20 bg-black/70 px-4 py-2 font-medium text-cyan-50 backdrop-blur-md" />
          </div>
        </FadeIn>
      </section>

      <section id="projects" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Projects</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <motion.article key={project.title} whileHover={{ y: -10, scale: 1.02, rotateX: -6, rotateY: 6 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }} className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-black/20 p-4 backdrop-blur-sm">
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-cyan-300/20 opacity-0 transition group-hover:opacity-100" />
                <img src={project.image} alt={project.title} className="h-48 w-full rounded-[1.4rem] object-cover" />
                <div className="mt-5 space-y-4 p-2">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="text-sm leading-7 text-slate-400">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100">{item}</span>)}
                  </div>
                  <div className="flex gap-3 pt-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100 transition hover:scale-105">GitHub <ArrowRight className="h-4 w-4" /></a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-100 transition hover:scale-105">Live Demo</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </FadeIn>
      </section>

      <section id="timeline" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-black/15 p-8 backdrop-blur-sm sm:p-12">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Timeline</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">A path shaped by momentum</h2>
          </div>
          <div className="space-y-8">
            {timelineItems.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="relative pl-10">
                <div className="absolute left-0 top-2 h-4 w-4 rounded-full border border-cyan-300 bg-cyan-400/40" />
                <div className="rounded-[1.4rem] border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-400">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </section>

      <section id="achievements" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-white/10 bg-black/15 p-8 backdrop-blur-sm sm:grid-cols-4 sm:p-12">
          {[
            { value: '1400+', label: 'Critical Bugs Logged' },
            { value: '10+', label: 'Certifications' },
            { value: '20+', label: 'Projects' },
            { value: '5+', label: 'Major Milestones' },
          ].map((item) => (
            <div key={item.label} className="rounded-[1.4rem] border border-white/10 bg-white/8 p-6 text-center">
              <div className="text-4xl font-semibold text-cyan-200">{item.value}</div>
              <div className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</div>
            </div>
          ))}
        </FadeIn>
      </section>

      <section id="contact" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-white/10 bg-black/15 p-8 backdrop-blur-sm lg:grid-cols-[0.8fr_1.2fr] sm:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Contact</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Let’s build something luminous</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">Reach out for product strategy, AI engineering, or a polished collaboration.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="rounded-[1rem] border border-white/10 bg-white/8 p-3 text-sm text-slate-300">
                <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Name</span>
                <input name="name" required className="w-full bg-transparent outline-none" placeholder="Your name" />
              </label>
              <label className="rounded-[1rem] border border-white/10 bg-white/8 p-3 text-sm text-slate-300">
                <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Email</span>
                <input name="email" type="email" required className="w-full bg-transparent outline-none" placeholder="you@example.com" />
              </label>
            </div>
            <label className="block rounded-[1rem] border border-white/10 bg-white/8 p-3 text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Subject</span>
              <input name="subject" required className="w-full bg-transparent outline-none" placeholder="Project discussion" />
            </label>
            <label className="block rounded-[1rem] border border-white/10 bg-white/8 p-3 text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Message</span>
              <textarea name="message" required rows={5} className="w-full resize-none bg-transparent outline-none" placeholder="Tell me about the idea..." />
            </label>
            <div className="flex items-center gap-4">
              <button type="submit" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:scale-105 hover:shadow-cyber" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {isSubmitted && <span className="text-sm text-emerald-300">Message queued successfully.</span>}
              {submitError && <span role="alert" className="text-sm text-rose-300">{submitError}</span>}
            </div>
          </form>
        </FadeIn>
      </section>

      <section id="social" className="relative z-10 px-6 py-24 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-6xl p-4 sm:p-8">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">Social Links</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Connect across the network</h2>
          </div>
          <SocialFlipButton />
        </FadeIn>
      </section>

      <footer className="relative z-10 px-6 pb-20 pt-8 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-white/15 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-cyan-100">
              <Trophy className="h-5 w-5" />
              <span className="text-lg font-semibold">Shivam Roy</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">© 2026. Crafted with precision.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://github.com/Ninjaboy249/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-cyan-400/20 bg-white/10 p-3 text-cyan-100 transition hover:scale-110"><Github className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/shivam-roy-6814953b7/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-cyan-400/20 bg-white/10 p-3 text-cyan-100 transition hover:scale-110"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:royshivamninja@gmail.com" aria-label="Email" className="rounded-full border border-cyan-400/20 bg-white/10 p-3 text-cyan-100 transition hover:scale-110"><Mail className="h-4 w-4" /></a>
          </div>
        </FadeIn>
      </footer>
    </main>
  );
}
