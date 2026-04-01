import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      {/* Header */}
      <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Technical Writing & Insights
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight text-on-surface mb-6 leading-tight">
            Thoughts & <span className="text-primary">Insights</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-3xl leading-relaxed">
            Blog posts coming soon. Check back for updates on development, technology, and project insights.
          </p>
        </motion.div>
      </div>

      {/* Empty State */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col items-center justify-center min-h-96 py-24 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-8">
          <Mail className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-4">
          No blogs are added yet
        </h2>
        <p className="text-lg text-on-surface-variant mb-12 max-w-md">
          Blog posts are coming soon. Stay tuned for articles about development, technology, and project insights.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-on-primary text-base font-medium hover:bg-primary/90 transition-all hover:scale-105 gap-2 shadow-lg shadow-primary/20 cursor-pointer"
        >
          Back to Home
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
