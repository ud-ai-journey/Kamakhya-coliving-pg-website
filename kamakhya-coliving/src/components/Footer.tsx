import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="py-12 bg-ink text-paper border-t border-paper/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo variant="full" theme="light" />
          
          <div className="flex gap-8">
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">Terms of Service</a>
            <a href="#" className="font-sans text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">House Rules</a>
          </div>

          <p className="font-sans text-[10px] uppercase tracking-widest opacity-30">
            © 2026 Kamakhya Coliving. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
