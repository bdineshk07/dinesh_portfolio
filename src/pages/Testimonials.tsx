import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "Jane is an exceptional designer who truly understands the balance between aesthetics and functionality. Her work on our enterprise dashboard completely transformed how our team interacts with data.",
    author: "Sarah Jenkins",
    role: "VP of Product, TechCorp",
    image: "https://picsum.photos/seed/sarah/100/100",
    rating: 5
  },
  {
    id: 2,
    content: "Working with Jane was a breeze. She took our vague requirements and turned them into a polished, intuitive mobile app that our users love. Her attention to detail is unmatched.",
    author: "Michael Chen",
    role: "Founder, HealthStartup",
    image: "https://picsum.photos/seed/michael/100/100",
    rating: 5
  },
  {
    id: 3,
    content: "The design system Jane built for us has saved our engineering team countless hours. It's scalable, well-documented, and beautifully crafted.",
    author: "Emily Rodriguez",
    role: "Lead Engineer, GlobalTech",
    image: "https://picsum.photos/seed/emily/100/100",
    rating: 5
  },
  {
    id: 4,
    content: "Jane's ability to simplify complex workflows is her superpower. She consistently delivers designs that are not only visually stunning but also highly effective in achieving business goals.",
    author: "David Kim",
    role: "Director of UX, E-commerce Giant",
    image: "https://picsum.photos/seed/david/100/100",
    rating: 5
  },
  {
    id: 5,
    content: "We hired Jane to rebrand our SaaS product, and the results exceeded our expectations. The new identity is modern, professional, and perfectly captures our company's vision.",
    author: "Amanda Foster",
    role: "CMO, SaaS Solutions",
    image: "https://picsum.photos/seed/amanda/100/100",
    rating: 5
  },
  {
    id: 6,
    content: "A true professional. Jane is communicative, meets deadlines, and brings a wealth of knowledge to every project. I highly recommend her to anyone looking for top-tier design work.",
    author: "James Wilson",
    role: "CEO, Creative Agency",
    image: "https://picsum.photos/seed/james/100/100",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      {/* Header */}
      <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface mb-6"
        >
          Client <span className="text-primary">Feedback</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl md:text-2xl text-on-surface-variant leading-relaxed"
        >
          Don't just take my word for it. Here's what people I've worked with have to say about my design process and the results we've achieved together.
        </motion.p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-surface-container p-8 rounded-3xl border border-outline-variant/30 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
          >
            <div className="mb-6 text-primary/20">
              <Quote className="w-12 h-12" />
            </div>
            
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8 flex-grow italic">
              "{testimonial.content}"
            </p>
            
            <div className="flex items-center gap-4 mt-auto">
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-headline font-bold text-on-surface">{testimonial.author}</h4>
                <p className="text-sm text-on-surface-variant font-medium">{testimonial.role}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-24 bg-primary-container rounded-[3rem] p-12 text-center border border-outline-variant/30"
      >
        <h2 className="text-3xl md:text-5xl font-headline font-bold text-on-primary-container mb-6">
          Ready to start your next project?
        </h2>
        <p className="text-xl text-on-primary-container/80 mb-10 max-w-2xl mx-auto">
          Let's collaborate to build something amazing. I'm currently accepting new clients for Q4.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-primary text-on-primary font-medium hover:bg-primary/90 transition-colors"
        >
          Get in Touch
        </a>
      </motion.div>
    </div>
  );
}
