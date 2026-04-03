import { motion } from 'motion/react';
import { Quote, Star, Mail } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "Dinesh built our vacation rental platform from scratch — the property search, booking flow, and JWT authentication worked flawlessly on launch day. He's thorough, communicative, and writes clean code.",
    author: "Ravi Kumar",
    role: "Product Lead, StayEasy",
    image: "https://picsum.photos/seed/ravi/100/100",
    rating: 5
  },
  {
    id: 2,
    content: "The AI chatbot Dinesh developed exceeded our expectations. The multi-intent classification was accurate and the real-time response streaming made the UX feel native. Highly recommended.",
    author: "Priya Sharma",
    role: "CTO, BotWorks AI",
    image: "https://picsum.photos/seed/priya/100/100",
    rating: 5
  },
  {
    id: 3,
    content: "Dinesh delivered a rock-solid WebRTC conferencing platform with screen sharing and chat. He handled the signaling architecture well and kept latency impressively low under multi-user load.",
    author: "Arun Reddy",
    role: "Engineering Manager, ConnectHQ",
    image: "https://picsum.photos/seed/arun/100/100",
    rating: 5
  },
  {
    id: 4,
    content: "A rare combination of backend depth and frontend polish. Dinesh's REST APIs were well-structured, properly secured, and easy for our team to consume. He thinks like a senior despite being early in his career.",
    author: "Sneha Iyer",
    role: "Tech Lead, DevForge",
    image: "https://picsum.photos/seed/sneha/100/100",
    rating: 5
  },
  {
    id: 5,
    content: "Dinesh's grasp of the full MERN stack is impressive. He set up our MongoDB schema, Express routes, and React frontend in a single sprint — and the quality held up under code review.",
    author: "Karthik Nair",
    role: "Senior Developer, StackBridge",
    image: "https://picsum.photos/seed/karthik/100/100",
    rating: 5
  },
  {
    id: 6,
    content: "Worked with Dinesh on a Python NLP project. His understanding of transformer models and Hugging Face pipelines saved us significant research time. Proactive, sharp, and great to collaborate with.",
    author: "Meera Patel",
    role: "Data Scientist, NLPLabs",
    image: "https://picsum.photos/seed/meera/100/100",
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
          Don't just take my word for it. Here's what people I've worked with have to say about my development process and the results we've achieved together.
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
          Ready to build something together?
        </h2>
        <p className="text-xl text-on-primary-container/80 mb-10 max-w-2xl mx-auto">
          I'm open to freelance projects and full-time opportunities. Let's create something great.
        </p>
        <a
          href="mailto:bdineshkrishna07@gmail.com"
          className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary text-on-primary font-medium hover:bg-primary/90 transition-colors"
        >
          <Mail className="w-5 h-5" />
          Get in Touch
        </a>
      </motion.div>
    </div>
  );
}
