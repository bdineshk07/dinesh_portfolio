import { motion } from 'motion/react';
import { ArrowUpRight, Filter } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import vacationRentalImg from '../images/vacation_rental.jpeg';
import aiChatbotImg from '../images/AI_chatbot.jpeg';
import zoomImg from '../images/zoom.jpeg';

const categories = ['All', 'Full-Stack', 'AI/ML', 'Real-Time'];

const projects = [
  {
    id: 1,
    title: 'Vacation Rental Platform',
    category: 'Full-Stack',
    description: 'A full-stack rental platform enabling property listing, booking, and real-time availability tracking with secure JWT auth and multi-criteria property filtering.',
    image: vacationRentalImg,
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    color: 'bg-blue-100'
  },
  {
    id: 2,
    title: 'AI-Powered Chatbot System',
    category: 'AI/ML',
    description: 'A conversational chatbot using transformer models for context-aware language understanding, with multi-intent classification, NER, and real-time response streaming.',
    image: aiChatbotImg,
    tags: ['Python', 'NLP', 'Hugging Face', 'FastAPI', 'REST APIs'],
    color: 'bg-purple-100'
  },
  {
    id: 3,
    title: 'Real-Time Video Conferencing',
    category: 'Real-Time',
    description: 'A real-time conferencing platform supporting multi-user video, audio, screen sharing, and chat with JWT auth, room IDs, and WebRTC signaling optimization.',
    image: zoomImg,
    tags: ['Node.js', 'React.js', 'WebRTC', 'Socket.io', 'JWT'],
    color: 'bg-green-100'
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      {/* Header */}
      <div className="mb-16 md:mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6"
        >
          Curated <span className="text-primary">Projects</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl md:text-2xl text-on-surface-variant max-w-3xl leading-relaxed"
        >
          A selection of my recent work across full-stack web apps, AI systems, and real-time platforms. Each project represents a unique engineering challenge and a production-ready solution.
        </motion.p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                activeCategory === category
                  ? 'bg-primary text-on-primary shadow-md'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <button className="hidden md:flex items-center gap-2 px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filter</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex flex-col h-full"
          >
            <Link to={`/case-study`} className="block relative aspect-4/3 rounded-3xl overflow-hidden mb-6 bg-surface-container-high">
              <img
                src={project.image}
                alt={project.title}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface/90 backdrop-blur flex items-center justify-center text-on-surface opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </Link>
            
            <div className="grow flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-bold tracking-widest text-primary uppercase">{project.category}</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant" />
                <span className="text-sm text-on-surface-variant">2023</span>
              </div>
              
              <Link to={`/case-study`} className="block group-hover:text-primary transition-colors">
                <h2 className="text-2xl md:text-3xl font-headline font-bold text-on-surface mb-4 leading-tight">
                  {project.title}
                </h2>
              </Link>
              
              <p className="text-on-surface-variant mb-6 leading-relaxed grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-3 py-1 bg-surface-container text-on-surface-variant text-xs font-medium rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      {filteredProjects.length > 0 && (
        <div className="mt-20 text-center">
          <button className="inline-flex items-center justify-center h-14 px-8 rounded-full border-2 border-outline-variant text-on-surface font-medium hover:border-primary hover:text-primary transition-colors cursor-pointer">
            Load More Projects
          </button>
        </div>
      )}
    </div>
  );
}
