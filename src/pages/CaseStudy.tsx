import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Database, Server, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import vacationRentalImg from '../images/vacation_rental.jpeg';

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
                  Full-Stack Web App
                </span>
                <span className="text-sm text-on-surface-variant font-medium">2025</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-8 leading-tight">
                Vacation <br />
                <span className="text-primary">Rental Platform</span>
              </h1>

              <p className="text-xl md:text-2xl text-on-surface-variant leading-relaxed mb-12">
                A production-ready rental platform with property listing, real-time availability tracking, multi-criteria filtering, and secure JWT authentication — built end-to-end on the MERN stack.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Role</p>
                  <p className="text-on-surface font-medium">Full-Stack Developer</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Timeline</p>
                  <p className="text-on-surface font-medium">8 Weeks</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Platform</p>
                  <p className="text-on-surface font-medium">Web / Responsive</p>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Stack</p>
                  <p className="text-on-surface font-medium">MERN</p>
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
                  src={vacationRentalImg}
                  alt="Vacation Rental Platform Preview"
                  className="object-cover w-full h-full"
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
            Building a reliable multi-user rental system from scratch.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed">
            <p className="mb-6">
              The goal was to build a full-featured rental platform where hosts could list properties and guests could search, filter, and book — all in real time, with no double-bookings.
            </p>
            <p className="mb-6">Key engineering challenges included:</p>
            <ul className="list-disc pl-6 space-y-4 mb-8">
              <li>Preventing concurrent booking conflicts across simultaneous users.</li>
              <li>Multi-criteria property filtering (location, price range, availability) with performant MongoDB queries.</li>
              <li>Secure role-based access control for host vs. guest vs. admin workflows.</li>
              <li>Maintaining a responsive, intuitive UI across mobile and desktop.</li>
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
            API-first design with a focus on data integrity.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed mb-12">
            <p>
              The backend was designed API-first — Express routes were built and tested in Postman before any frontend work began. MongoDB schemas were carefully indexed for the filtering queries that drive the core UX.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">JWT Auth & RBAC</h4>
              <p className="text-on-surface-variant">Implemented access tokens with refresh rotation, and role-based middleware to protect host and admin routes from unauthorized access.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Database className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">MongoDB Schema Design</h4>
              <p className="text-on-surface-variant">Modeled properties, bookings, and users with compound indexes to support fast filtered queries on location, price, and availability windows.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Server className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">REST API Architecture</h4>
              <p className="text-on-surface-variant">Built a clean Express REST API with proper error handling, input validation, and consistent response structures that the React frontend consumes.</p>
            </div>
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline font-bold text-on-surface mb-4">React State Management</h4>
              <p className="text-on-surface-variant">Used Context API with useReducer for global auth state, and local state for search filters — keeping the component tree predictable and maintainable.</p>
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
            src={vacationRentalImg}
            alt="Vacation Rental Platform Interface"
            className="object-cover w-full h-full"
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
            A production-grade platform shipped end-to-end.
          </h3>
          <div className="prose prose-lg prose-slate max-w-none text-on-surface-variant leading-relaxed mb-12">
            <p>
              The platform handles concurrent bookings without conflicts, serves filtered property results in under 200ms, and maintains a clean, responsive UI that works across all devices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">&lt;200ms</p>
              <p className="text-on-primary-container font-medium">Filtered search response time</p>
            </div>
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">0</p>
              <p className="text-on-primary-container font-medium">Booking conflicts under concurrent load</p>
            </div>
            <div className="text-center p-8 bg-primary-container rounded-3xl">
              <p className="text-5xl font-headline font-bold text-primary mb-4">3</p>
              <p className="text-on-primary-container font-medium">User roles secured with RBAC</p>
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
          <h3 className="text-2xl font-headline font-bold text-on-surface mb-8">Technologies Used</h3>
          <div className="flex flex-wrap gap-4">
            {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Postman', 'Git'].map((tech) => (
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
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-6">Explore More</h2>
            <h3 className="text-4xl md:text-6xl font-headline font-bold text-on-surface mb-8 group-hover:text-primary transition-colors">
              View All Projects
            </h3>
            <div className="inline-flex items-center justify-center h-16 px-10 rounded-full bg-primary text-on-primary text-xl font-bold group-hover:scale-105 transition-transform gap-3 shadow-xl">
              Browse Projects
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
