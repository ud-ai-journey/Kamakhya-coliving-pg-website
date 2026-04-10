import { motion } from "motion/react";
import { Phone, MapPin, Send } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    roomType: "Double Sharing",
    message: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const whatsappNumber = "919886805449"; // Primary number
    const text = `*New Visit Request - Kamakhya Coliving*%0A%0A` +
                 `*Name:* ${formData.name}%0A` +
                 `*Phone:* ${formData.phone}%0A` +
                 `*Room Type:* ${formData.roomType}%0A` +
                 `*Message:* ${formData.message || "No additional message"}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-ink text-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              className="font-sans text-xs uppercase tracking-[0.4em] block mb-4"
            >
              Get In Touch
            </motion.span>
            <h2 className="text-5xl md:text-7xl mb-10">Start Your <span className="italic text-accent">Journey</span> With Us</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-paper/5 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest opacity-50 mb-1">Call Us</p>
                  <p className="text-xl font-serif">+91 98868 05449 / 99486 55880</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-paper/5 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest opacity-50 mb-1">Visit Us</p>
                  <p className="text-xl font-serif leading-snug">
                    KAMAKHYA COLIVING PG, <br />
                    Hebbal, Bengaluru, <br />
                    Karnataka 560045
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-paper text-ink p-10 md:p-16 rounded-[40px]"
          >
            <h3 className="text-3xl mb-8">Schedule a Visit</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-[10px] uppercase tracking-widest opacity-50">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-ink/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-[10px] uppercase tracking-widest opacity-50">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-ink/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none" 
                    placeholder="+91 00000 00000" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest opacity-50">Preferred Room Type</label>
                <select 
                  value={formData.roomType}
                  onChange={(e) => setFormData({...formData, roomType: e.target.value})}
                  className="w-full bg-ink/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none appearance-none"
                >
                  <option>Double Sharing</option>
                  <option>Couple-Friendly Room</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest opacity-50">Message (Optional)</label>
                <textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-ink/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none h-32 resize-none" 
                  placeholder="Tell us when you'd like to visit..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-ink text-paper py-5 rounded-2xl font-sans text-sm uppercase tracking-widest hover:bg-accent transition-all flex items-center justify-center gap-3"
              >
                <Send size={16} />
                Schedule via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
