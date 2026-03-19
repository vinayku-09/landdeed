import { Twitter, Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/60 bg-white/40 backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-900/50">
      <div className="container mx-auto max-w-7xl px-10 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          
          {/* Company Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-black text-white italic text-sm">L</div>
              <span className="text-lg font-black tracking-tighter">LANDEED INFOTECH PVT LTD</span>
            </div>
            <p className="text-[13px] font-medium text-slate-500 leading-relaxed max-w-xs">
              Revolutionizing real estate through blockchain transparency and AI-driven market intelligence.
            </p>
            <div className="flex gap-4 mt-2">
              <Twitter className="h-5 w-5 text-slate-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-slate-400 hover:text-blue-700 cursor-pointer transition-colors" />
              <Facebook className="h-5 w-5 text-slate-400 hover:text-blue-600 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-slate-400 hover:text-pink-600 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Contact Us</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-3 text-[13px] font-bold text-slate-600">
                <Phone className="h-4 w-4 text-blue-600" /> +91 9819086916
              </li>
              <li className="flex items-center gap-3 text-[13px] font-bold text-slate-600">
                <Mail className="h-4 w-4 text-blue-600" /> vinaysingh6916@gmail.com
              </li>
            </ul>
          </div>

          {/* Address Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Headquarters</h4>
            <div className="flex items-start gap-3 text-[13px] font-bold text-slate-600 leading-relaxed">
              <MapPin className="h-4 w-4 text-blue-600 mt-1 shrink-0" />
              <p>
                Kalyan West, Mumbai Metropolitan Region,<br />
                Maharashtra, India - 421301
              </p>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            © 2026 LANDEED INFOTECH PVT LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="hover:text-slate-900 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-900 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
