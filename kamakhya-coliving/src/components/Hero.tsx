import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775812525/2025-04-09_qlxq5k.webp" 
          alt="Kamakhya Coliving Exterior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-paper/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
          >
            Redefining Urban Living
          </motion.span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8">
            Elevated <br />
            <span className="italic text-accent">Coliving</span> <br />
            Experience
          </h1>
          <p className="font-body text-lg md:text-xl text-ink/70 max-w-md mb-8 leading-relaxed">
            Step into a modern, thoughtfully designed coliving space where comfort meets convenience. 
            Kamakhya offers a premium lifestyle with well-ventilated rooms, quality interiors, and a peaceful environment.
          </p>

          <div className="space-y-3 mb-10">
            {["Brand-new building", "Balcony in every room", "Clean, safe & secure"].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="font-sans text-sm uppercase tracking-widest opacity-80">{item}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#rooms"
              className="bg-ink text-paper px-8 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-accent transition-all flex items-center gap-2 group"
            >
              Explore Rooms
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="border border-ink/20 px-8 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-ink hover:text-paper transition-all"
            >
              Book a Visit
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="aspect-[4/5] rounded-[40px] overflow-hidden border-[12px] border-paper shadow-2xl relative z-10">
            <img 
              src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775812521/2025-04-09_13_l0r3qt.webp" 
              alt="Kamakhya Coliving Night View" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-sage/20 rounded-full blur-3xl" />
          
          <div className="absolute bottom-12 -left-12 bg-paper p-6 rounded-2xl shadow-xl z-20 max-w-[200px]">
            <span className="font-serif text-4xl block mb-1">4.8/5</span>
            <span className="font-sans text-[10px] uppercase tracking-widest opacity-60">Average Resident Rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
