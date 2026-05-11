import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-deep relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-60 pointer-events-none" />
      <div className="container-x relative py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <img src="/assets/conquer-hire-logo.png" alt="Conquer Hire" className="h-28 w-auto mb-4" />
            <p className="text-grey-mid text-sm leading-relaxed mb-5">
              India's strategic workforce partner — building high-performance teams across IT, GCC, Leadership, and Enterprise functions.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-grey-mid hover:text-white hover:border-orange hover:bg-orange/10 transition"
                  aria-label="Social"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="label-tag mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Insights", "/insights"],
                ["Careers", "/careers"],
                ["Contact Us", "/contact"],
              ].map(([l, t]) => (
                <li key={l}>
                  <Link to={t} className="text-grey-mid hover:text-orange transition">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label-tag mb-4">Services</div>
            <ul className="space-y-2 text-sm">
              {[
                ["IT Hiring", "/services/it-hiring"],
                ["AI & ML", "/services/it-hiring"],
                ["Cloud & DevOps", "/services/it-hiring"],
                ["Leadership", "/services/other-solutions"],
                ["GCC Hiring", "/services/other-solutions"],
                ["Non-IT Hiring", "/services/non-it-hiring"],
                ["Contract Staffing", "/services/other-solutions"],
              ].map(([l, t]) => (
                <li key={l}>
                  <Link to={t} className="text-grey-mid hover:text-orange transition">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label-tag mb-4">Contact</div>
            <ul className="space-y-3 text-sm text-grey-mid">
              <li className="flex gap-3"><MapPin size={16} className="text-orange-glow shrink-0 mt-0.5" /> Bengaluru, Karnataka, India</li>
              <li className="flex gap-3"><Mail size={16} className="text-orange-glow shrink-0 mt-0.5" /> info@conquerhire.com</li>
              <li className="flex gap-3"><Phone size={16} className="text-orange-glow shrink-0 mt-0.5" /> +91 9XXXXXXXXX</li>
            </ul>
            <a
              href="https://wa.me/919000000000"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-orange text-white text-sm font-semibold hover:bg-orange-glow transition"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-grey-mid">
          <div>© 2025 Conquer Hire LLP. All Rights Reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-orange">Privacy Policy</a>
            <a href="#" className="hover:text-orange">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
