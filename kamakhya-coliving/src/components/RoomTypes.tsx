import { motion } from "motion/react";
import { User, Users, Users2 } from "lucide-react";

const rooms = [
  {
    title: "Double Sharing Room",
    type: "Shared Living",
    image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812525/unnamed_bgyih8.webp",
    icon: Users,
    features: ["Comfortable Bedding", "Spacious Wardrobes", "Proper Ventilation"],
    desc: "Spacious and well-designed rooms ideal for sharing. Includes comfortable bedding, storage space, and proper ventilation for a relaxed stay."
  },
  {
    title: "Couple-Friendly Room",
    type: "Private Living",
    image: "https://res.cloudinary.com/do5mujy8i/image/upload/v1775812523/2025-04-09_6_k0ybeh.webp",
    icon: User,
    features: ["Maximum Privacy", "Premium Interiors", "Attached Balcony"],
    desc: "Private and comfortable rooms suitable for couples. Designed to provide a balance of privacy, space, and comfort."
  }
];

export default function RoomTypes() {
  return (
    <section id="rooms" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
          >
            Your Private Sanctuary
          </motion.span>
          <h2 className="text-5xl md:text-7xl mb-6">Choose Your <span className="italic text-accent">Space</span></h2>
          <p className="font-body text-ink/60 leading-relaxed">
            Whether you prefer solitude or social living, we have the perfect room for you. 
            All rooms are fully furnished with premium fittings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[4/5] rounded-[32px] overflow-hidden mb-8 relative">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-paper/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2">
                  <room.icon size={14} className="text-accent" />
                  <span className="font-sans text-[10px] uppercase tracking-widest font-semibold">{room.type}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <a href="#contact" className="w-full bg-paper text-ink py-4 rounded-xl font-sans text-xs text-center uppercase tracking-widest hover:bg-accent hover:text-paper transition-all">
                    Enquire Now
                  </a>
                </div>
              </div>
              
              <div className="mb-4">
                <h3 className="text-3xl font-serif mb-2">{room.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed mb-6">{room.desc}</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {room.features.map(f => (
                  <span key={f} className="text-[10px] font-sans uppercase tracking-widest bg-ink/5 px-3 py-1 rounded-full opacity-60">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
