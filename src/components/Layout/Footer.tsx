import { Link } from "react-router-dom";
import { Phone, Mail, Clock, ShieldCheck, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Areas We Serve", path: "/areas" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    { name: "Residential Moving", path: "/services" },
    { name: "Commercial Moving", path: "/services" },
    { name: "Junk & Furniture Removal", path: "/services" },
    { name: "Appliance Disposal", path: "/services" },
    { name: "Furniture Assembly & Disassembly", path: "/services" },
    { name: "Construction Debris Cleanup", path: "/services" },
  ];

  const areas = [
    { name: "Calgary, AB", path: "/areas" },
    { name: "Chestermere, AB", path: "/areas" },
    { name: "Airdrie, AB", path: "/areas" },
    { name: "Okotoks, AB", path: "/areas" },
    { name: "Surrounding Communities", path: "/areas" },
  ];

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-brand-navy/10 relative overflow-hidden">
      {/* Background Accent Graphics */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-orange blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand & Overview */}
          <div className="flex flex-col gap-6">
            <img
              src="/logo.png"
              alt="Best Moving & Dumping Logo"
              className="h-12 w-auto object-contain self-start bg-white/10 p-2 rounded-lg"
            />
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Best Moving & Dumping delivers high-end residential and commercial moving, appliance disposal, and waste cleanup. Serving Calgary and surrounding areas with integrity, efficiency, and transparent pricing.
            </p>
            <div className="flex items-center gap-3 text-brand-orange bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl self-start">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-wider text-white">Fully Licensed & Insured</span>
            </div>
          </div>

          {/* Service Links */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-orange">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {services.map((svc) => (
                <li key={svc.name}>
                  <Link
                    to={svc.path}
                    className="text-white/70 hover:text-brand-orange text-sm transition-colors duration-200"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Service Areas */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-brand-orange">Quick Links</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-white/70 hover:text-brand-orange text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-brand-orange">Service Areas</h4>
              <ul className="grid grid-cols-2 gap-2">
                {areas.map((area) => (
                  <li key={area.name} className="flex items-center gap-1.5 text-white/70 text-sm">
                    <MapPin className="w-3.5 h-3.5 text-white/40" />
                    <Link to={area.path} className="hover:text-brand-orange transition-colors">
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-orange">Contact Details</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              <li>
                <a
                  href="tel:4039215240"
                  className="flex items-start gap-3 hover:text-brand-orange transition-colors group"
                >
                  <Phone className="w-5 h-5 text-brand-orange mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">(403) 921-5240</span>
                    <span className="text-xs text-white/50">Call or Text for Quotes</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <a
                  href="mailto:bestmovinganddumping@gmail.com"
                  className="flex items-start gap-3 hover:text-brand-orange transition-colors"
                >
                  <Mail className="w-5 h-5 text-brand-orange mt-0.5" />
                  <span className="break-all">bestmovinganddumping@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-orange mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Mon - Sun: 8:00 AM - 7:00 PM</span>
                  <span className="text-xs text-white/50">Available 7 Days a Week</span>
                </div>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.facebook.com/share/1CZoNNGeAs/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-orange text-white hover:text-white transition-all duration-200 border border-white/10"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/bestmovinganddumpingcompany"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-orange text-white hover:text-white transition-all duration-200 border border-white/10"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-white/50 gap-4">
          <p>© {currentYear} Best Moving & Dumping. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span>Calgary, Alberta & Surrounding Areas</span>
            <span className="text-brand-orange/60 font-semibold">Premium Moving & Disposal Services</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
