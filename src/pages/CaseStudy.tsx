import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layout, Smartphone, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CaseStudy() {
  return (
    <div className="pb-24 md:pb-32">
      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-container/20 to-transparent -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-12 font-medium">
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container text-sm font-medium">
                  Web Application
                </span>
                <span className="text-sm text-on-surface-variant font-medium">2023</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-8 leading-tight">
                Fintech <br />
                <span className="text-primary">Dashboard</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-on-surface-variant leading-relaxed mb-12">
                A comprehensive financial dashboard for enterprise clients to manage their assets and track performance metrics in real-time.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Role</p>
                  <p className="text-on-surface font-medium">Lead Designer</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Timeline</p>
                  <p className="text-on-surface font-medium">12 Weeks</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Platform</p>
                  <p className="text-on-surface font-medium">Web / Desktop</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Client</p>
                  <p className="text-on-surface font-medium">Acme Finance</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-surface-container-high shadow-2xl border border-outline-variant/20">
                <img
                  src="https://picsum.photos/seed/fintech/1200/900"
                  alt="Fintech Dashboard Preview"
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        {/* The Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">The Challenge</h2>
          <h3 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-8">
            Simplifying complex financial data for enterprise users.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed">
            <p className="mb-6">
              Acme Finance's legacy system was outdated, slow, and difficult to navigate. Users were spending too much time trying to find critical information, leading to frustration and decreased productivity.
            </p>
            <p className="mb-6">
              The main challenges were:
            </p>
            <ul className="list-disc pl-6 space-y-4 mb-8">
              <li>Information overload: Too much data presented without clear hierarchy.</li>
              <li>Poor navigation: Users struggled to find specific reports and tools.</li>
              <li>Lack of customization: Dashboards were rigid and couldn't be tailored to individual roles.</li>
              <li>Performance issues: Slow load times for large datasets.</li>
            </ul>
          </div>
        </motion.div>

        {/* The Approach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">The Approach</h2>
          <h3 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-8">
            User-centric design driven by research and testing.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed mb-12">
            <p>
              We started with extensive user research, conducting interviews with 20+ key stakeholders and end-users to understand their workflows, pain points, and goals. This informed our information architecture and initial wireframes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">User Research</h4>
              <p className="text-on-surface-variant">Conducted contextual inquiries and user interviews to map out current workflows and identify critical pain points.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Layout className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">Wireframing</h4>
              <p className="text-on-surface-variant">Created low-fidelity wireframes to test new navigation structures and data visualization concepts rapidly.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">Prototyping</h4>
              <p className="text-on-surface-variant">Built interactive prototypes in Figma to validate the new user flows and gather feedback before development.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">Usability Testing</h4>
              <p className="text-on-surface-variant">Iterated on the designs based on 3 rounds of usability testing with actual enterprise users.</p>
            </div>
          </div>
        </motion.div>

        {/* Full Width Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative aspect-video rounded-3xl overflow-hidden bg-surface-container-high shadow-2xl border border-outline-variant/20 -mx-4 sm:-mx-6 lg:-mx-32"
        >
          <img
            src="https://picsum.photos/seed/dashboard/1600/900"
            alt="Dashboard Interface Details"
            className="object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* The Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">The Impact</h2>
          <h3 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-8">
            Measurable improvements in efficiency and satisfaction.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed mb-12">
            <p>
              The redesigned dashboard was launched to a pilot group of 500 users, resulting in overwhelmingly positive feedback. The new modular architecture allowed users to customize their views, significantly reducing the time spent searching for data.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">45%</p>
              <p className="text-on-primary-container font-medium">Reduction in task completion time</p>
            </div>
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">82%</p>
              <p className="text-on-primary-container font-medium">Increase in user satisfaction score</p>
            </div>
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">3x</p>
              <p className="text-on-primary-container font-medium">Faster data loading times</p>
            </div>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-outline-variant/30 pt-16"
        >
          <h3 className="text-2xl font-headline font-bold text-on-surface mb-8">Technologies & Tools Used</h3>
          <div className="flex flex-wrap gap-4">
            {['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'D3.js', 'Storybook', 'Jest'].map((tech) => (
              <span key={tech} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface font-medium">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Next Project CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <Link to="/projects" className="group block relative rounded-[3rem] overflow-hidden bg-surface-container-low border border-outline-variant/30 p-12 md:p-24 text-center hover:bg-surface-container transition-colors">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-6">Next Project</h2>
            <h3 className="text-4xl md:text-6xl font-headline font-bold text-on-surface mb-8 group-hover:text-primary transition-colors">
              Health Tracking App
            </h3>
            <div className="inline-flex items-center justify-center h-16 px-10 rounded-full bg-primary text-on-primary text-xl font-bold group-hover:scale-105 transition-transform gap-3 shadow-xl">
              View Case Study
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
