import { motion } from "motion/react";
import { ExternalLink, Image as ImageIcon, Play, Map as MapIcon } from "lucide-react";

const galleryItems = [
  { title: "Building Exterior", type: "Exterior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812525/2025-04-09_qlxq5k.webp", desc: "Modern living in a prime location at Hebbal, Bengaluru." },
  { title: "Street View", type: "Exterior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812524/2025-04-09_3_davt81.webp", desc: "Easy access to offices, transport, and daily essentials." },
  { title: "Night View", type: "Exterior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812521/2025-04-09_13_l0r3qt.webp", desc: "A space that feels like home — day & night." },
  { title: "Open Balcony", type: "Amenities", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812524/2025-04-09_2_knas6z.webp", desc: "Fresh air and natural light in every room." },
  { title: "Relaxing Balcony", type: "Amenities", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812520/unnamed_1_wxv4y2.webp", desc: "Outdoor space designed for your relaxation." },
  { title: "Modern Interiors", type: "Interior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812524/2025-04-09_1_xcm6v2.webp", desc: "Clean and well-maintained living environment." },
  { title: "Ample Storage", type: "Room", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812522/2025-04-09_10_aeeewl.webp", desc: "Spacious cupboards for all your belongings." },
  { title: "Individual Wardrobes", type: "Room", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812522/2025-04-09_9_k2jcfe.webp", desc: "Secure storage space for every resident." },
  { title: "Self Cooking Area", type: "Amenities", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812524/2025-04-09_4_sgrsnt.webp", desc: "Cook your way with our dedicated kitchen space." },
  { title: "Dining Space", type: "Interior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812520/2025-04-09_18_tgmqsx.webp", desc: "Clean and organized dining for comfort and hygiene." },
  { title: "Laundry Facility", type: "Amenities", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812520/2025-04-09_19_uclhdi.webp", desc: "Hassle-free washing and drying facilities." },
  { title: "Devotional Space", type: "Interior", image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812523/2025-04-09_5_opf09e.webp", desc: "A calm and positive atmosphere for peaceful living." },
];

export default function Gallery() {
  const mapsLink = "https://www.google.com/maps/place/KAMAKHYA+COLIVING+PG/@13.0365696,77.6147876,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae17df00a5dd53:0x6ad180499496154f!8m2!3d13.0365696!4d77.6173625!16s%2Fg%2F11x2py1pdc";

  return (
    <section id="gallery" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              Visual Experience
            </motion.span>
            <h2 className="text-5xl md:text-7xl leading-tight">
              A Glimpse into <span className="italic text-accent">Luxury</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <a 
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-ink text-paper px-6 py-3 rounded-full font-sans text-xs uppercase tracking-widest hover:bg-accent transition-all group"
            >
              <ImageIcon size={14} />
              View All Photos
              <ExternalLink size={12} className="opacity-50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden cursor-pointer mb-6">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-paper/90 backdrop-blur-md px-4 py-1.5 rounded-full">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-ink font-semibold">{item.type}</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
              <p className="text-ink/60 text-sm font-body leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-24 p-12 rounded-[40px] bg-ink text-paper flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
              <MapIcon size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-1">Virtual 360° Tour</h3>
              <p className="text-paper/50 text-sm font-body">Experience Kamakhya from the comfort of your home.</p>
            </div>
          </div>
          <a 
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-paper text-ink px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-accent hover:text-paper transition-all"
          >
            Start Tour
          </a>
        </motion.div>
      </div>
    </section>
  );
}
