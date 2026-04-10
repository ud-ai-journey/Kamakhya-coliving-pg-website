import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Exterior & Location */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[16/10] rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775812524/2025-04-09_3_davt81.webp" 
                alt="Kamakhya Street View" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 bg-accent text-ink p-8 rounded-3xl shadow-xl hidden md:block">
              <span className="font-serif text-3xl block mb-1">Prime</span>
              <span className="font-sans text-[10px] uppercase tracking-widest opacity-60">Location in Hebbal</span>
            </div>
          </motion.div>

          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              Exterior & Location
            </motion.span>
            <h2 className="text-5xl md:text-6xl mb-8 leading-tight">Modern Living in a <span className="italic text-accent">Prime</span> Location</h2>
            <p className="font-body text-ink/70 text-lg leading-relaxed mb-8">
              Located in Hebbal, Bengaluru, Kamakhya Coliving PG offers easy access to offices, transport, and daily essentials. 
              The property is situated in a calm and accessible neighborhood, making it ideal for both professionals and students.
            </p>
          </div>
        </div>

        {/* Night View Experience */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              Night View Experience
            </motion.span>
            <h2 className="text-5xl md:text-6xl mb-8 leading-tight">A Space That Feels Like Home — <span className="italic text-accent">Day & Night</span></h2>
            <p className="font-body text-ink/70 text-lg leading-relaxed mb-8">
              The building is well-lit and secure, offering a peaceful and comfortable atmosphere even during late hours. 
              Experience the serenity of a space designed for your peace of mind.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-[16/10] rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775812521/2025-04-09_13_l0r3qt.webp" 
                alt="Kamakhya Night View" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
