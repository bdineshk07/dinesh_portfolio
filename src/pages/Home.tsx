import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Cpu, Radio, Braces, ChevronRight, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutMeImg from '../images/about_me.jpeg';
import vacationRentalImg from '../images/vacation_rental.jpeg';
import zoomImg from '../images/zoom.jpeg';

const techStack = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'WebRTC',
  'Socket.io', 'JWT', 'FastAPI', 'Docker', 'AWS', 'REST APIs',
];

const expertise = [
  {
    icon: <Code2 className="w-6 h-6" />,
    label: '01',
    title: 'Full-Stack Development',
    description: 'End-to-end web apps with React, Node.js, Express, and MongoDB — from authentication to deployment.',
    gradient: 'from-blue-500 to-indigo-600',
    bg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    tag: 'MERN Stack',
  },
  {
    icon: <Braces className="w-6 h-6" />,
    label: '02',
    title: 'REST APIs & Backend',
    description: 'Secure, performant APIs with JWT auth, role-based access control, and optimized query performance.',
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-gradient-to-br from-violet-50 to-purple-50',
    border: 'border-violet-200',
    tag: 'Node.js / Express',
  },
  {
    icon: <Radio className="w-6 h-6" />,
    label: '03',
    title: 'Real-Time Systems',
    description: 'WebRTC video conferencing and Socket.io-powered collaboration platforms with optimized signaling.',
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    tag: 'WebRTC / Socket.io',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    label: '04',
    title: 'AI & NLP',
    description: 'Conversational chatbots with transformer models, multi-intent classification, and entity recognition.',
    gradient: 'from-orange-500 to-rose-500',
    bg: 'bg-gradient-to-br from-orange-50 to-rose-50',
    border: 'border-orange-200',
    tag: 'Python / Hugging Face',
  },
];

const featuredProjects = [
  {
    title: 'Vacation Rental Platform',
    category: 'Full-Stack Web App',
    tags: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
    image: vacationRentalImg,
    accent: 'from-blue-600 to-indigo-600',
  },
  {
    title: 'Real-Time Video Conferencing',
    category: 'Real-Time Systems',
    tags: ['WebRTC', 'Socket.io', 'React.js'],
    image: zoomImg,
    accent: 'from-emerald-600 to-teal-600',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col pb-24">

      {/* ── Hero ────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tertiary/8 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Available for opportunities
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tight text-on-surface leading-[1.05] mb-6"
              >
                Building the{' '}
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-tertiary">
                    web
                  </span>
                  <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 100 6" preserveAspectRatio="none">
                    <path d="M0 5 Q25 0 50 5 Q75 10 100 5" stroke="url(#u)" strokeWidth="2" fill="none" />
                    <defs>
                      <linearGradient id="u" x1="0" x2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" />
                        <stop offset="100%" stopColor="var(--color-tertiary)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                ,<br />one stack at a time.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-on-surface-variant leading-relaxed mb-10 max-w-lg"
              >
                Hi, I'm <span className="font-semibold text-on-surface">B Dinesh</span> — a Full-Stack Developer specializing in MERN stack, real-time systems, and AI-driven web applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary text-on-primary font-semibold hover:bg-primary/90 transition-all hover:scale-105 gap-2 shadow-lg shadow-primary/25 text-sm"
                >
                  View My Work
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="mailto:bdineshkrishna07@gmail.com"
                  className="inline-flex items-center justify-center h-12 px-7 rounded-full border-2 border-outline-variant text-on-surface font-semibold hover:border-primary hover:text-primary transition-all gap-2 text-sm"
                >
                  <Mail className="w-4 h-4" />
                  Hire Me
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <span className="text-xs text-on-surface-variant font-medium">Find me on</span>
                <div className="flex gap-3">
                  <a href="https://github.com/bdineshk07" target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/in/bdineshk07/" target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — photo + floating chips */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:flex justify-center"
            >
              {/* Main image */}
              <div className="relative w-80 xl:w-96">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img src={aboutMeImg} alt="B Dinesh" className="object-cover w-full h-full" />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent" />
                </div>

                {/* Floating chips */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute -top-6 -left-10 bg-surface rounded-2xl shadow-xl border border-outline-variant/20 px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white text-xs font-bold">Re</div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">React.js</p>
                    <p className="text-xs text-on-surface-variant">Frontend</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-6 -left-8 bg-surface rounded-2xl shadow-xl border border-outline-variant/20 px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">No</div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">Node.js</p>
                    <p className="text-xs text-on-surface-variant">Backend</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-1/3 -right-12 bg-surface rounded-2xl shadow-xl border border-outline-variant/20 px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-white text-xs font-bold">AI</div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">AI / NLP</p>
                    <p className="text-xs text-on-surface-variant">Python</p>
                  </div>
                </motion.div>

                {/* Stats badge */}
                <div className="absolute -bottom-4 -right-4 bg-primary text-on-primary rounded-2xl shadow-xl px-5 py-4">
                  <p className="text-2xl font-headline font-extrabold">3+</p>
                  <p className="text-xs font-medium opacity-80">Projects Built</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Tech Ticker ─────────────────────────────── */}
      <div className="border-y border-outline-variant/30 bg-surface-container-low py-4 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex gap-8 whitespace-nowrap w-max"
        >
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant px-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── About ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold tracking-widest text-primary uppercase mb-4">About Me</p>
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface leading-tight mb-6">
              Building with <span className="text-primary">purpose</span>,<br />shipping with passion.
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed mb-8">
              <p>
                I'm a Computer Science graduate from the <span className="font-medium text-on-surface">Institute of Aeronautical Engineering, Hyderabad</span>. I build scalable full-stack applications using the MERN stack, real-time systems with WebRTC and Socket.io, and AI-powered solutions with Python and NLP.
              </p>
              <p>
                I enjoy turning complex requirements into clean, performant software — from secure authentication and REST APIs to real-time video conferencing and conversational AI.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { value: '3', label: 'Projects', color: 'text-blue-600', bg: 'bg-blue-50' },
                { value: '2', label: 'Certifications', color: 'text-violet-600', bg: 'bg-violet-50' },
                { value: '4+', label: 'Technologies', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              ].map((s) => (
                <div key={s.label} className={`${s.bg} rounded-2xl p-4 text-center`}>
                  <p className={`text-3xl font-headline font-extrabold ${s.color} mb-1`}>{s.value}</p>
                  <p className="text-xs font-medium text-on-surface-variant">{s.label}</p>
                </div>
              ))}
            </div>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm"
            >
              View my full journey
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {/* Large image */}
            <div className="col-span-2 aspect-[16/9] rounded-3xl overflow-hidden relative shadow-lg">
              <img src={aboutMeImg} alt="B Dinesh working" className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-linear-to-tr from-primary/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                {['MERN Stack', 'WebRTC', 'Python'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur text-xs font-semibold text-on-surface shadow">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {/* Stat cards */}
            <div className="bg-primary rounded-2xl p-6 flex flex-col justify-between">
              <Code2 className="w-7 h-7 text-on-primary/70 mb-4" />
              <div>
                <p className="text-3xl font-headline font-extrabold text-on-primary">MERN</p>
                <p className="text-sm text-on-primary/70 font-medium mt-1">Primary Stack</p>
              </div>
            </div>
            <div className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between border border-outline-variant/20">
              <Cpu className="w-7 h-7 text-primary/60 mb-4" />
              <div>
                <p className="text-3xl font-headline font-extrabold text-on-surface">AI/NLP</p>
                <p className="text-sm text-on-surface-variant font-medium mt-1">Python + HuggingFace</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Expertise ───────────────────────────────── */}
      <section className="py-24 bg-surface-container-low border-y border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Expertise</p>
              <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-on-surface">What I do best</h2>
            </div>
            <p className="text-on-surface-variant max-w-sm leading-relaxed text-sm">
              A full toolkit for building modern, production-ready digital products — from concept to deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-3xl p-6 border ${item.bg} ${item.border} hover:-translate-y-2 transition-all duration-300 group overflow-hidden`}
              >
                {/* Number watermark */}
                <span className="absolute top-4 right-5 text-6xl font-headline font-extrabold text-on-surface/5 select-none leading-none">
                  {item.label}
                </span>

                <div className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} text-white flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface/80 text-xs font-semibold text-on-surface-variant mb-3 border border-outline-variant/20">
                  {item.tag}
                </span>

                <h3 className="text-lg font-headline font-bold text-on-surface mb-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Selected Work ───────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Portfolio</p>
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-on-surface">Selected Work</h2>
          </div>
          <Link
            to="/projects"
            className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm"
          >
            All Projects
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden"
            >
              <div className="aspect-[16/10] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent`} />

                {/* Top-right arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <ExternalLink className="w-4 h-4" />
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur text-white text-xs font-medium border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">{project.category}</p>
                  <h3 className="text-xl font-headline font-bold text-white">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full border-2 border-outline-variant text-on-surface font-medium hover:border-primary hover:text-primary transition-colors gap-2 w-full sm:w-auto text-sm"
          >
            View All Projects
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[2.5rem] overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-linear-to-br from-primary via-primary to-tertiary" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.12),_transparent_60%)]" />

          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-white/5" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 p-10 md:p-16 items-center">
            <div>
              <p className="text-on-primary/70 text-sm font-semibold uppercase tracking-widest mb-4">Let's Collaborate</p>
              <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-on-primary leading-tight mb-4">
                Have a project in mind?
              </h2>
              <p className="text-on-primary/75 leading-relaxed">
                I'm open to freelance projects and full-time opportunities. Let's build something great together.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:bdineshkrishna07@gmail.com"
                className="inline-flex items-center justify-center gap-3 h-14 px-8 rounded-2xl bg-on-primary text-primary font-bold hover:scale-105 transition-transform shadow-xl text-sm"
              >
                <Mail className="w-5 h-5" />
                bdineshkrishna07@gmail.com
              </a>
              <div className="flex gap-3">
                <a
                  href="https://github.com/bdineshk07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-white/10 text-on-primary font-semibold hover:bg-white/20 transition-colors border border-white/20 text-sm"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bdineshk07/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-white/10 text-on-primary font-semibold hover:bg-white/20 transition-colors border border-white/20 text-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
