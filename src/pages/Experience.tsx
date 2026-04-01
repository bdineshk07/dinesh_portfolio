import { motion } from 'motion/react';
import { GraduationCap, Code, Award, Wrench, Layers, Cloud, BookOpen } from 'lucide-react';

const experiences = [
  {
    id: 1,
    type: 'certification',
    role: 'Full Stack Web Development (MERN)',
    company: 'Apna College',
    period: 'Jul 2025 – Dec 2025',
    highlights: [
      'Built full-stack applications using MongoDB, Express.js, React.js, and Node.js with REST APIs',
      'Worked with modern JavaScript (ES6+), Git workflows, and state management patterns',
      'Practiced deployment workflows and production-ready development practices',
    ],
  },
  {
    id: 2,
    type: 'certification',
    role: 'Data Structures and Algorithms (C++)',
    company: 'Apna College',
    period: 'Mar 2025 – Jul 2025',
    highlights: [
      'Covered arrays, linked lists, stacks, queues, trees, and graphs',
      'Applied recursion, dynamic programming, and graph traversal algorithms',
      'Solved competitive programming problems in C++',
    ],
  },
  {
    id: 3,
    type: 'education',
    role: 'B.Tech — Computer Science and Engineering',
    company: 'Institute of Aeronautical Engineering, Hyderabad',
    period: 'Sep 2021 – May 2025',
    highlights: [
      'Built strong foundations in algorithms, data structures, and software engineering',
      'Developed projects across full-stack web, real-time systems, and AI/NLP',
      'Graduated with consistent academic performance',
    ],
  },
  {
    id: 4,
    type: 'education',
    role: 'Senior Secondary — MPC',
    company: 'Sri Chaitanya Junior College, Hyderabad',
    period: 'Aug 2019 – May 2021',
    highlights: [
      'Focused on Mathematics, Physics, and Chemistry',
      'Built strong analytical and problem-solving fundamentals',
    ],
  },
];

const skillCategories = [
  {
    label: 'Languages',
    icon: <Code className="w-4 h-4" />,
    cardBg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
    accent: 'border-l-4 border-blue-500',
    iconBg: 'bg-blue-500 text-white',
    headerColor: 'text-blue-700',
    tagBg: 'bg-blue-500 text-white',
    skills: ['JavaScript (ES6+)', 'Python', 'C/C++', 'Java', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Frameworks & Libraries',
    icon: <Layers className="w-4 h-4" />,
    cardBg: 'bg-gradient-to-br from-violet-50 to-purple-50',
    accent: 'border-l-4 border-violet-500',
    iconBg: 'bg-violet-500 text-white',
    headerColor: 'text-violet-700',
    tagBg: 'bg-violet-500 text-white',
    skills: ['React.js', 'Node.js', 'Express.js', 'Flask', 'FastAPI', 'Socket.io'],
  },
  {
    label: 'Concepts',
    icon: <BookOpen className="w-4 h-4" />,
    cardBg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
    accent: 'border-l-4 border-emerald-500',
    iconBg: 'bg-emerald-500 text-white',
    headerColor: 'text-emerald-700',
    tagBg: 'bg-emerald-500 text-white',
    skills: ['REST APIs', 'Data Structures & Algorithms', 'OOP', 'WebRTC', 'JWT', 'MERN Stack'],
  },
  {
    label: 'Developer Tools',
    icon: <Wrench className="w-4 h-4" />,
    cardBg: 'bg-gradient-to-br from-orange-50 to-amber-50',
    accent: 'border-l-4 border-orange-500',
    iconBg: 'bg-orange-500 text-white',
    headerColor: 'text-orange-700',
    tagBg: 'bg-orange-500 text-white',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'JIRA', 'Docker'],
  },
  {
    label: 'Cloud & Platforms',
    icon: <Cloud className="w-4 h-4" />,
    cardBg: 'bg-gradient-to-br from-sky-50 to-cyan-50',
    accent: 'border-l-4 border-sky-500',
    iconBg: 'bg-sky-500 text-white',
    headerColor: 'text-sky-700',
    tagBg: 'bg-sky-500 text-white',
    skills: ['Amazon Web Services (AWS)', 'Docker', 'Kubernetes'],
  },
];

const stats = [
  { value: '3', label: 'Projects Built' },
  { value: '2', label: 'Certifications' },
  { value: '4', label: 'Years of Study' },
  { value: '10+', label: 'Technologies' },
];

export default function Experience() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      {/* Header */}
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6"
        >
          My <span className="text-primary">Journey</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl md:text-2xl text-on-surface-variant leading-relaxed"
        >
          Education, certifications, and the skills I've built along the way.
        </motion.p>
      </div>

      {/* Stats Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-surface-container rounded-2xl p-6 text-center border border-outline-variant/20"
          >
            <p className="text-3xl md:text-4xl font-headline font-extrabold text-primary mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-on-surface-variant font-medium">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Timeline */}
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            Certifications & Education
          </h2>

          <div className="relative border-l-2 border-outline-variant/30 ml-4 space-y-10 pb-4">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-10"
              >
                {/* Timeline dot */}
                <div className={`absolute -left-2.75 top-3 w-5 h-5 rounded-full border-4 border-surface ${exp.type === 'certification' ? 'bg-primary' : 'bg-tertiary'}`} />

                {/* Card */}
                <div className="bg-surface border border-outline-variant/20 rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        exp.type === 'certification'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-tertiary/10 text-tertiary'
                      }`}
                    >
                      {exp.type === 'certification' ? (
                        <Award className="w-3 h-3" />
                      ) : (
                        <GraduationCap className="w-3 h-3" />
                      )}
                      {exp.type === 'certification' ? 'Certification' : 'Education'}
                    </span>
                    <span className="text-xs font-medium text-on-surface-variant bg-surface-container px-3 py-1 rounded-full whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-headline font-bold text-on-surface mb-1 leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-4">{exp.company}</p>

                  <ul className="space-y-2">
                    {exp.highlights.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Code className="w-5 h-5" />
            </div>
            Skills & Tools
          </h2>

          <div className="space-y-6">
            {skillCategories.map((cat, index) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className={`rounded-2xl p-5 ${cat.cardBg} ${cat.accent}`}
              >
                <div className={`flex items-center gap-2 mb-4 font-headline font-bold text-sm ${cat.headerColor}`}>
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center ${cat.iconBg}`}>
                    {cat.icon}
                  </div>
                  {cat.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${cat.tagBg}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
