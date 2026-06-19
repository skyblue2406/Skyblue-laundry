import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground border-t mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
                <circle cx="20" cy="20" r="18" className="fill-primary" />
                <path d="M12 26 Q20 12 28 26" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
                <circle cx="20" cy="10" r="3" fill="white" />
              </svg>
              <span className="font-bold text-base" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>Sky-Blue</span>
            </div>
            <p className="text-sm text-sidebar-foreground/70 max-w-xs">
              Premium laundry and dry cleaning services. We take the worry away — fresh, clean, and on time, every time.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-sidebar-foreground/90 uppercase tracking-wide">Services</h3>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li><Link href="/services" className="hover:text-primary transition-colors">Wash & Fold</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Dry Cleaning</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Linens & Bedding</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Alterations</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Commercial</Link></li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-sidebar-foreground/90 uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li><Link href="/book" className="hover:text-primary transition-colors">Schedule Pickup</Link></li>
              <li><Link href="/track" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">How It Works</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-sidebar-foreground/90 uppercase tracking-wide">Contact</h3>
            <ul className="space-y-3 text-sm text-sidebar-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span>(240) 463-1793</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span>hello@skybluelaundry.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Serving Odenton, Annapolis, Columbia & surrounding areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sidebar-foreground/50">
          <span>© {new Date().getFullYear()} Sky-Blue Laundry & Dry Cleaning. All rights reserved.</span>
          <span>Mon–Sat 7am–8pm · Sun 9am–5pm</span>
        </div>
      </div>
    </footer>
  );
}
