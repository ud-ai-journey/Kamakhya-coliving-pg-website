import { motion } from "motion/react";
import { Wifi, Utensils, Shield, Zap, Coffee, Tv, Wind, Waves } from "lucide-react";

const reasons = [
  { title: "Brand-new building", desc: "Modern design with fresh, well-maintained facilities." },
  { title: "Balcony in every room", desc: "Ensuring fresh air and natural ventilation for all residents." },
  { title: "Clean & well-maintained", desc: "Regular housekeeping to keep your living space hygienic." },
  { title: "Suitable for all", desc: "Perfect for professionals, students, and couples alike." },
  { title: "Peaceful & secure", desc: "A safe haven with 24/7 security and a calm atmosphere." },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-ink text-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              The Kamakhya Advantage
            </motion.span>
            <h2 className="text-5xl md:text-7xl leading-tight mb-10">
              Why Choose <span className="italic text-accent">Kamakhya</span>?
            </h2>
            
            <div className="space-y-8">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-ink transition-all">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif mb-1">{reason.title}</h3>
                    <p className="text-paper/50 text-sm leading-relaxed">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[40px] overflow-hidden border-[12px] border-paper/5">
              <img 
                src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775812521/2025-04-09_14_ydkyoj.webp" 
                alt="Kamakhya Lifestyle" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
