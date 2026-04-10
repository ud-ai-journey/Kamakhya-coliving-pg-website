import { motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Amenities", href: "#amenities" },
    { name: "Rooms", href: "#rooms" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#A67C52] border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <Logo variant="full" theme="light" />
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="font-sans text-xs uppercase tracking-widest text-white hover:text-white/70 transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="tel:+919886805449"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 bg-white text-[#A67C52] px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest hover:bg-paper transition-all font-bold shadow-md"
          >
            <Phone size={14} />
            Book Now
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-[#A67C52] border-b border-white/10"
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-2xl text-white hover:text-white/70 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+919886805449"
            className="flex items-center justify-center gap-2 bg-white text-[#A67C52] py-4 rounded-xl font-sans text-sm uppercase tracking-widest font-bold"
          >
            <Phone size={16} />
            Call to Book
          </a>
        </div>
      </motion.div>
    </nav>
  );
}
