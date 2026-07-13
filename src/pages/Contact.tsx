import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    location: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesOption = [
    "Residential Moving",
    "Commercial Moving",
    "Junk Removal & Hauling",
    "Furniture Assembly / Disassembly",
    "Appliance Disposal & Recycling",
    "Construction Debris Cleanup",
    "Other Services",
  ];

  const locationsOption = [
    "Calgary",
    "Chestermere",
    "Airdrie",
    "Okotoks",
    "Other / Nearby Areas",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct WhatsApp message text
    const messageText = `Hello Best Moving & Dumping,

I would like to request a free quote. Here are my details:

• Name: ${formData.name}
• Phone: ${formData.phone}
• Email: ${formData.email}
• Service Needed: ${formData.service}
• Location: ${formData.location}
${formData.message.trim() ? `• Details: ${formData.message}` : ""}`;

    // Encode text and generate WhatsApp link
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/14039215240?text=${encodedText}`;

    // Redirect to WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        location: "",
        message: "",
      });
    }, 800);
  };

  return (
    <div className="relative">
      {/* 1. CONTACT HERO */}
      <section className="relative pt-40 pb-28 bg-brand-navy text-white overflow-hidden flex items-center min-h-[60vh]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center gap-6">
          {/* Badge Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-brand-navy/60 border border-white/10 rounded-full backdrop-blur-md"
          >
            <Mail className="w-4 h-4 text-brand-orange" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">We're Here To Help</span>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.2] text-white"
          >
            Have questions or ready<br />
            to <span className="text-brand-orange">schedule your move?</span>
          </motion.h1>
          
          {/* Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mt-1"
          >
            Fill out the form below, and our dispatchers will respond shortly.
          </motion.p>

          {/* Orange Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-16 h-[3px] bg-brand-orange mx-auto mt-2"
          />
        </div>
      </section>

      {/* 2. FORM & INFO GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8 text-left">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full">Contact Info</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-4 tracking-tight">Direct Connections</h2>
              <p className="text-brand-charcoal/70 text-sm mt-2">Call, email, or connect with our social media channels.</p>
            </div>

            <ul className="flex flex-col gap-6 text-sm text-brand-charcoal">
              <li>
                <a
                  href="tel:4039215240"
                  className="flex items-start gap-4 p-5 rounded-2xl border border-brand-border bg-brand-light hover:bg-white hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="bg-brand-navy p-3.5 rounded-xl text-white group-hover:bg-brand-orange transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-brand-charcoal/50 uppercase tracking-wider">Phone Call or Text</span>
                    <span className="block font-extrabold text-brand-navy text-lg sm:text-xl mt-1">(403) 921-5240</span>
                    <span className="text-xs text-brand-charcoal/60 mt-1 block">Free Estimates & Inquiries</span>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="mailto:bestmovinganddumping@gmail.com"
                  className="flex items-start gap-4 p-5 rounded-2xl border border-brand-border bg-brand-light hover:bg-white hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="bg-brand-navy p-3.5 rounded-xl text-white group-hover:bg-brand-orange transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-brand-charcoal/50 uppercase tracking-wider">Email Address</span>
                    <span className="block font-bold text-brand-navy text-sm sm:text-base mt-1.5 break-all">bestmovinganddumping@gmail.com</span>
                    <span className="text-xs text-brand-charcoal/60 mt-1 block">Send photos of junk/furniture for estimates</span>
                  </div>
                </a>
              </li>

              <li>
                <div className="flex items-start gap-4 p-5 rounded-2xl border border-brand-border bg-brand-light">
                  <div className="bg-brand-navy p-3.5 rounded-xl text-white">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-brand-charcoal/50 uppercase tracking-wider">Business Hours</span>
                    <span className="block font-bold text-brand-navy text-sm sm:text-base mt-1.5">Mon - Sun: 8:00 AM - 7:00 PM</span>
                    <span className="text-xs text-brand-charcoal/60 mt-1 block">Service Operating 7 Days a Week</span>
                  </div>
                </div>
              </li>
            </ul>

            {/* Social Channels */}
            <div className="p-6 rounded-2xl border border-brand-border bg-brand-light flex flex-col gap-4">
              <h4 className="font-bold text-brand-navy text-sm uppercase tracking-wider">Social Channels</h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/share/1CZoNNGeAs/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-brand-border text-brand-navy hover:text-brand-orange hover:shadow-md transition-all rounded-xl text-xs font-bold uppercase"
                >
                  <span className="font-bold text-brand-navy">Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/bestmovinganddumpingcompany"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-brand-border text-brand-navy hover:text-brand-orange hover:shadow-md transition-all rounded-xl text-xs font-bold uppercase"
                >
                  <span className="font-bold text-brand-navy">Instagram</span>
                </a>
              </div>
            </div>

            {/* Shield Check Badge */}
            <div className="flex items-center gap-3 bg-brand-light border border-brand-border p-4 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-brand-orange flex-shrink-0" />
              <span className="text-xs text-brand-charcoal/80">Fully Licensed cargo carriers featuring active Alberta Workers Protection insurance.</span>
            </div>
          </div>

          {/* Form Area */}
          <div className="lg:col-span-8">
            <div className="bg-brand-light border border-brand-border rounded-3xl p-8 sm:p-12 shadow-sm text-left relative overflow-hidden">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 gap-6"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-navy/5 flex items-center justify-center text-brand-orange border border-brand-border">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">Quote Request Received!</h3>
                    <p className="text-brand-charcoal/70 text-sm sm:text-base mt-3 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Best Moving & Dumping. Our Calgary coordinator will review your project and follow up with a quote or phone call shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-brand-navy hover:bg-brand-orange text-white hover:text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors mt-4"
                  >
                    Send Another Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Name *</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors"
                        placeholder="(403) 555-5555"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Email *</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="location" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Service Location *</label>
                      <select
                        name="location"
                        id="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors"
                      >
                        <option value="">Select Location</option>
                        {locationsOption.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Service Needed */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Service Required *</label>
                    <select
                      name="service"
                      id="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors"
                    >
                      <option value="">Select Service Type</option>
                      {servicesOption.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-navy">Project details & notes</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-sm focus:border-brand-orange focus:outline-none transition-colors resize-y"
                      placeholder="Please details inventory size, specific heavy furniture, or junk disposal volume."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-orange hover:bg-brand-orange/95 disabled:bg-brand-orange/70 text-white font-bold text-center py-4 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-md mt-2 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Submitting Request..." : "Submit Quote Request"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
