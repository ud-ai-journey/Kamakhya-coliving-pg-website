import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sai Prasad",
    role: "Local Guide",
    text: "I’ve been staying at Kamakhya Co-living PG for a while now, and it’s been an amazing experience! One of the first things that stands out is that it’s a brand-new building, which means everything feels fresh, modern, and well-maintained.",
    rating: 5
  },
  {
    name: "rahin reddy",
    role: "Resident",
    text: "Stayed here for a few months and had a very good experience. Rooms are neat, food is homely, and the atmosphere feels safe. Management is friendly and always ready to help. Highly recommended for working professionals and students.",
    rating: 5
  },
  {
    name: "basireddy madhusudhan reddy",
    role: "Local Guide",
    text: "A wonderful haven for couples to live together. Every room comes with a balcony and is fully ventilated, ensuring comfort and fresh air throughout.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="text-center md:text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              Resident Stories
            </motion.span>
            <h2 className="text-5xl md:text-7xl">What Our <span className="italic text-accent">Residents</span> Say</h2>
          </div>
          <div className="flex items-center gap-4 bg-ink text-paper p-6 rounded-2xl shadow-xl">
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <div className="h-8 w-px bg-paper/20" />
            <span className="font-serif text-xl">4.8 Excellent</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[32px] shadow-sm border border-ink/5 relative group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-accent/10 w-12 h-12 group-hover:text-accent/20 transition-colors" />
              <div className="flex text-accent mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="font-body text-ink/70 leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div>
                <h4 className="font-serif text-xl mb-1">{review.name}</h4>
                <p className="font-sans text-[10px] uppercase tracking-widest opacity-50">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
