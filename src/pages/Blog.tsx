import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Clock, Search, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const articles = [
  {
    id: 1,
    title: 'The Future of Design Systems in Enterprise Software',
    excerpt: 'Exploring how AI and automation are changing the way we build and maintain design systems at scale.',
    date: 'Oct 12, 2023',
    readTime: '8 min read',
    category: 'Design Systems',
    image: 'https://picsum.photos/seed/designsystem/800/400',
    featured: true
  },
  {
    id: 2,
    title: 'Designing for Accessibility: Beyond Color Contrast',
    excerpt: 'A comprehensive guide to creating truly inclusive digital experiences for all users.',
    date: 'Sep 28, 2023',
    readTime: '6 min read',
    category: 'Accessibility',
    image: 'https://picsum.photos/seed/a11y/800/400',
    featured: false
  },
  {
    id: 3,
    title: 'The Psychology of Micro-interactions',
    excerpt: 'How small animations and feedback loops can significantly impact user satisfaction and retention.',
    date: 'Sep 15, 2023',
    readTime: '5 min read',
    category: 'UX Research',
    image: 'https://picsum.photos/seed/ux/800/400',
    featured: false
  },
  {
    id: 4,
    title: 'Transitioning from Graphic Design to Product Design',
    excerpt: 'My personal journey and the key skills you need to make the switch successfully.',
    date: 'Aug 30, 2023',
    readTime: '10 min read',
    category: 'Career',
    image: 'https://picsum.photos/seed/career/800/400',
    featured: false
  },
  {
    id: 5,
    title: 'Mastering Figma Variables for Advanced Prototyping',
    excerpt: 'Step-by-step tutorial on using variables to create dynamic, stateful prototypes.',
    date: 'Aug 12, 2023',
    readTime: '12 min read',
    category: 'Tutorials',
    image: 'https://picsum.photos/seed/figma/800/400',
    featured: false
  }
];

export default function Blog() {
  const featuredArticle = articles.find(a => a.featured);
  const regularArticles = articles.filter(a => !a.featured);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      {/* Header */}
      <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6"
          >
            Thoughts & <span className="text-primary">Insights</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-on-surface-variant max-w-2xl leading-relaxed"
          >
            Writing about design, technology, and my experiences building digital products.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full md:w-auto"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search articles..." 
            className="w-full md:w-80 h-14 pl-12 pr-4 rounded-full bg-surface-container border border-outline-variant/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface placeholder:text-on-surface-variant/50"
          />
        </motion.div>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-24"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-8">Featured Article</h2>
          <Link to={`/blog/${featuredArticle.id}`} className="group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="aspect-video lg:aspect-4/3 rounded-3xl overflow-hidden bg-surface-container-high relative">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container text-sm font-medium">
                    {featuredArticle.category}
                  </span>
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <Calendar className="w-4 h-4" />
                    {featuredArticle.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <Clock className="w-4 h-4" />
                    {featuredArticle.readTime}
                  </div>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-6 leading-tight group-hover:text-primary transition-colors">
                  {featuredArticle.title}
                </h3>
                
                <p className="text-xl text-on-surface-variant leading-relaxed mb-8">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all">
                  Read Full Article
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      )}

      {/* Article List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 mb-24">
        {regularArticles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link to={`/blog/${article.id}`} className="group h-full flex flex-col">
              <div className="aspect-video rounded-2xl overflow-hidden bg-surface-container-high mb-6 relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-bold tracking-widest text-primary uppercase">
                  {article.category}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant" />
                <span className="text-sm text-on-surface-variant">{article.date}</span>
              </div>
              
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-4 leading-tight group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              
              <p className="text-on-surface-variant leading-relaxed mb-6 grow">
                {article.excerpt}
              </p>
              
              <div className="inline-flex items-center gap-2 text-primary font-medium mt-auto group-hover:gap-3 transition-all">
                Read More
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Newsletter */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-surface-container-low rounded-[3rem] p-12 md:p-24 text-center border border-outline-variant/30"
      >
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center mx-auto mb-8">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-6">
            Subscribe to my newsletter
          </h2>
          <p className="text-xl text-on-surface-variant mb-10">
            Get the latest articles, design resources, and insights delivered straight to your inbox once a month. No spam, unsubscribe anytime.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="grow h-14 px-6 rounded-full bg-surface border border-outline-variant/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
              required
            />
            <button 
              type="submit"
              className="h-14 px-8 rounded-full bg-primary text-on-primary font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
