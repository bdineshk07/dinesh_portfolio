import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Clock, Search, Mail, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';

const articles = [
  {
    id: 1,
    title: 'Building Real-Time Applications with WebRTC and Socket.io',
    excerpt: 'A deep dive into designing scalable real-time systems with peer-to-peer connections and event-driven architecture.',
    date: 'Mar 15, 2024',
    readTime: '12 min read',
    category: 'Backend',
    image: 'https://picsum.photos/seed/webrtc/800/400',
    featured: true,
    tags: ['WebRTC', 'Socket.io', 'Real-time']
  },
  {
    id: 2,
    title: 'Optimizing MongoDB Queries for Production Systems',
    excerpt: 'Essential techniques for query optimization, indexing strategies, and performance monitoring in large-scale databases.',
    date: 'Feb 28, 2024',
    readTime: '10 min read',
    category: 'Database',
    image: 'https://picsum.photos/seed/mongodb/800/400',
    featured: false,
    tags: ['MongoDB', 'Database', 'Performance']
  },
  {
    id: 3,
    title: 'React Hooks: Advanced Patterns and Best Practices',
    excerpt: 'Master custom hooks, hook composition, and state management patterns for scalable React applications.',
    date: 'Feb 10, 2024',
    readTime: '8 min read',
    category: 'Frontend',
    image: 'https://picsum.photos/seed/react/800/400',
    featured: false,
    tags: ['React', 'Hooks', 'Frontend']
  },
  {
    id: 4,
    title: 'Natural Language Processing with Hugging Face Transformers',
    excerpt: 'Building intelligent NLP applications: text classification, named entity recognition, and fine-tuning pretrained models.',
    date: 'Jan 20, 2024',
    readTime: '15 min read',
    category: 'AI/ML',
    image: 'https://picsum.photos/seed/nlp/800/400',
    featured: false,
    tags: ['NLP', 'Python', 'AI']
  },
  {
    id: 5,
    title: 'JWT Authentication: Secure Implementation Guide',
    excerpt: 'Complete guide to JWT implementation with best practices, token refresh strategies, and security considerations.',
    date: 'Jan 5, 2024',
    readTime: '9 min read',
    category: 'Backend',
    image: 'https://picsum.photos/seed/security/800/400',
    featured: false,
    tags: ['JWT', 'Security', 'Backend']
  }
];

const categories = ['All', ...new Set(articles.map(a => a.category))];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const filteredArticles = useMemo(() => {
    let filtered = articles.filter(article => {
      const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'oldest') {
      filtered = filtered.reverse();
    }

    return filtered;
  }, [activeCategory, searchQuery, sortBy]);

  const featuredArticle = articles.find(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured);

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
          <p className="text-lg md:text-xl text-on-surface-variant max-w-3xl leading-relaxed mb-8">
            In-depth articles about full-stack development, real-time systems, databases, and AI/ML. Sharing knowledge from building scalable applications.
          </p>
          <div className="flex gap-4">
            <div>
              <p className="text-2xl font-headline font-bold text-primary">{articles.length}</p>
              <p className="text-sm text-on-surface-variant">Articles</p>
            </div>
            <div>
              <p className="text-2xl font-headline font-bold text-primary">120+</p>
              <p className="text-sm text-on-surface-variant">Avg Minutes Read</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <div className="mb-16 md:mb-20 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Search articles by title or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-4 rounded-full bg-surface-container border border-outline-variant/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface placeholder:text-on-surface-variant/50"
          />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-primary text-on-primary shadow-md'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Sort */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-medium cursor-pointer hover:bg-surface-container-high transition-colors focus:outline-none focus:border-primary"
            >
              <option value="recent">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </motion.div>
        </div>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-bold mb-8">
            <span className="w-2 h-2 rounded-full bg-on-primary animate-pulse"></span>
            FEATURED
          </div>
          <Link to={`/blog/${featuredArticle.id}`} className="group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="aspect-video lg:aspect-4/3 rounded-3xl overflow-hidden bg-surface-container-high relative shadow-lg group-hover:shadow-2xl transition-shadow">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-bold">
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

                <h2 className="text-3xl md:text-5xl font-headline font-bold text-on-surface mb-6 leading-tight group-hover:text-primary transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredArticle.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-surface-container text-on-surface-variant text-xs font-medium rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all cursor-pointer">
                  Read Full Article
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      )}

      {/* Articles */}
      {regularArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-24">
          {regularArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/blog/${article.id}`} className="group h-full flex flex-col">
                <div className="aspect-video rounded-2xl overflow-hidden bg-surface-container-high mb-6 relative shadow-md group-hover:shadow-lg transition-shadow">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
                    {article.category}
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">{article.date}</span>
                </div>

                <h3 className="text-xl font-headline font-bold text-on-surface mb-4 leading-tight group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-on-surface-variant leading-relaxed mb-6 grow">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {article.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium bg-surface-container text-on-surface-variant rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all cursor-pointer">
                    Read More
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-on-surface-variant font-medium">{article.readTime}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <p className="text-lg text-on-surface-variant">No articles found matching your search.</p>
        </motion.div>
      )}

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-linear-to-br from-primary to-primary/80 rounded-3xl p-12 md:p-20 text-center text-on-primary relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23000000" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E" }}' }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-on-primary/20 text-on-primary flex items-center justify-center mx-auto mb-8">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6">
            Subscribe to my newsletter
          </h2>
          <p className="text-lg text-on-primary/90 mb-12 leading-relaxed">
            Get the latest articles, development insights, and tech tips delivered straight to your inbox. No spam, unsubscribe anytime.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="grow h-14 px-6 rounded-full bg-on-primary/20 text-on-primary placeholder:text-on-primary/60 focus:outline-none focus:ring-2 focus:ring-on-primary/30 transition-all font-medium"
              required
            />
            <button
              type="submit"
              className="h-14 px-8 rounded-full bg-on-primary text-primary font-bold hover:bg-on-primary/90 transition-all cursor-pointer whitespace-nowrap shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
