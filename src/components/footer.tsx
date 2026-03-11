import Link from "next/link";
import { Zap, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12 overflow-hidden relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <Zap className="h-8 w-8 text-primary" fill="currentColor" />
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter uppercase leading-none">Berjaya Prima</span>
                <span className="text-[10px] font-black text-primary tracking-[0.4em] uppercase leading-tight mt-1">Dielektrika</span>
              </div>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed max-w-sm">
              Engineered for reliability. Providing mission-critical electrical solutions for Indonesia's industrial growth since 2008.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all cursor-pointer">
                <span className="text-xs font-black">IN</span>
              </div>
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all cursor-pointer">
                <span className="text-xs font-black">WA</span>
              </div>
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all cursor-pointer">
                <span className="text-xs font-black">IG</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Sitemap</h3>
              <ul className="space-y-4 text-sm font-medium text-slate-300">
                <li><Link href="/about" className="hover:text-primary transition-colors">Corporate Profile</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Capabilities</Link></li>
                <li><Link href="/projects" className="hover:text-primary transition-colors">Portfolio</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Contact</h3>
              <ul className="space-y-4 text-sm font-medium text-slate-300">
                <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-primary shrink-0" /> Industrial Hub A1, West Java</li>
                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary shrink-0" /> +62 812-3456-7890</li>
                <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary shrink-0" /> info@bpdielektrika.com</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1 space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Newsletter</h3>
              <p className="text-xs text-slate-500 italic">Stay updated with our technical insights.</p>
              <div className="flex">
                <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 px-4 py-2 text-xs w-full outline-none focus:border-primary transition-colors" />
                <button className="bg-primary p-2 text-black hover:bg-white transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-mono text-slate-500">© 2024 BERJAYA PRIMA DIELEKTRIKA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Decoration */}
      <div className="absolute top-0 right-0 p-8 select-none pointer-events-none opacity-5">
        <span className="text-[15rem] font-black uppercase tracking-tighter">BP</span>
      </div>
    </footer>
  );
}
