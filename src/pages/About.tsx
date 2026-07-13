import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Award, Recycle, Phone, ArrowRight, Truck, Clock } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function About() {
  const values = [
    {
      title: "Licensed & Insured Safety",
      desc: "We prioritize security. Every mover is background-checked and trained, and our cargo services carry full commercial liability and WCB coverage.",
      icon: ShieldCheck,
    },
    {
      title: "Customer-First Philosophy",
      desc: "Our operations revolve around scheduling ease and transparent pricing. We communicate clearly at every turn so there are no surprises.",
      icon: HeartHandshake,
    },
    {
      title: "Efficiency & Punctuality",
      desc: "We understand that time is valuable. We arrive with organized moving gear, load vehicles systematically, and complete tasks safely on schedule.",
      icon: Clock,
    },
    {
      title: "Eco-Friendly Disposal Standard",
      desc: "Waste doesn't just go to landfills. We filter, donate usable items to Calgary charities, and recycle wood, metals, and appliances.",
      icon: Recycle,
    },
  ];

  return (
    <div className="relative">
      {/* 1. ABOUT HERO SECTION */}
      <section className="relative pt-40 pb-28 bg-brand-navy text-white overflow-hidden flex items-center min-h-[70vh]">
        {/* Subtle decorative grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center gap-6">
          {/* Badge Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-brand-navy/60 border border-white/10 rounded-full backdrop-blur-md"
          >
            <Award className="w-4 h-4 text-brand-orange" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">About Our Company</span>
          </motion.div>
          
          {/* Accent Prefix */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-4 text-xs font-black tracking-widest text-white uppercase"
          >
            <div className="w-8 h-[1px] bg-brand-orange" />
            <span>
              <span className="text-brand-orange">Calgary</span>'s Trusted Moving Experts
            </span>
            <div className="w-8 h-[1px] bg-brand-orange" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl leading-[1.1] text-white"
          >
            Moving Made Easy.<br />
            <span className="text-brand-orange">Calgary,</span> We've Got You.
          </motion.h1>
          
          {/* Orange Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-16 h-[3px] bg-brand-orange mx-auto mt-2"
          />

          {/* Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mt-1"
          >
            Best Moving & Dumping is Calgary's trusted brand for high-end residential moving, commercial business shifts, and garbage cleanup.
          </motion.p>

          {/* Call-to-action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 w-full sm:w-auto"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange/95 text-white font-bold px-8 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:4039215240"
              className="w-full sm:w-auto border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>(403) 921-5240</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Story Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-brand-border bg-brand-light aspect-[4/3] lg:aspect-[3/4] group">
              <img
                src="/image1.png"
                alt="Best Moving & Dumping local crew Calgary"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Story Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-4 tracking-tight">
                Established on Trust and Hard Work
              </h2>
            </div>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              Founded in Calgary, Alberta, Best Moving & Dumping started with a simple vision: to eliminate the stress and uncertainty that usually accompanies residential moving and junk removal. We saw a local market filled with generic contractors and realized that clients wanted more—they wanted a premium, highly organized service that treats their property with absolute care.
            </p>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              We invested in professional equipment, structured training systems, and eco-friendly sorting pipelines. Today, we handle relocations and waste disposal projects for thousands of homeowners and local commercial operators. Whether we are packing delicate china, moving large corporate workstations, or emptying renovation debris, we execute our tasks with precision and respect.
            </p>

            {/* Micro Callout Grid */}
            <div className="grid grid-cols-2 gap-6 mt-4 pt-6 border-t border-brand-border">
              <div>
                <span className="block font-black text-brand-navy text-2xl">Calgary & Area</span>
                <span className="text-xs text-brand-charcoal/60 uppercase font-semibold">Primary Service Region</span>
              </div>
              <div>
                <span className="block font-black text-brand-navy text-2xl">100% Insured</span>
                <span className="text-xs text-brand-charcoal/60 uppercase font-semibold">WCB & Full Liability</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION */}
      <section className="py-24 bg-brand-light border-y border-brand-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full">Core Values</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-4 tracking-tight">
              The Standards We Live By
            </h2>
            <p className="text-brand-charcoal/70 text-sm mt-3">
              We stand apart through our daily commitment to professionalism.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((val, idx) => {
              const ValIcon = val.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white border border-brand-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col items-start text-left"
                >
                  <div className="bg-brand-navy/5 p-3 rounded-2xl border border-brand-border text-brand-orange mb-6">
                    <ValIcon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-brand-navy text-lg leading-snug">{val.title}</h3>
                  <p className="text-brand-charcoal/70 text-sm mt-3 leading-relaxed">{val.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. COMMUNITY & ECO FOCUS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Community & Ecology</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-4 tracking-tight">
                Supporting Calgary & Protecting Our Environment
              </h2>
            </div>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              Best Moving & Dumping is deeply committed to supporting Calgary and surrounding Albertan communities. We believe a premium business has a responsibility to minimize its carbon footprint. That's why we take eco-friendly disposal seriously.
            </p>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              When we perform junk removal or cleanouts, we don't just dump everything at local landfills. Instead, our crew meticulously sorts items. Usable furniture, clothes, and appliances are donated directly to Calgary family shelters and charitable organizations, while metals, paperboard, and construction waste are routed to appropriate recycling centers.
            </p>

            <div className="flex flex-wrap gap-4 mt-2">
              <div className="flex items-center gap-3 bg-brand-light border border-brand-border px-5 py-3 rounded-2xl">
                <Truck className="w-5 h-5 text-brand-orange" />
                <span className="text-sm font-bold text-brand-navy">Weekly Donation Dropoffs</span>
              </div>
              <div className="flex items-center gap-3 bg-brand-light border border-brand-border px-5 py-3 rounded-2xl">
                <Recycle className="w-5 h-5 text-brand-orange" />
                <span className="text-sm font-bold text-brand-navy">Responsible Sorting Standards</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white aspect-[4/3] sm:aspect-[16/10] lg:aspect-square group">
              <img
                src="/image4.png"
                alt="Eco-friendly sorting and donation Calgary"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. ABOUT CTA */}
      <section className="bg-brand-navy py-20 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Work With Calgary's Most Reliable Crew</h2>
          <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed">
            Experience premium service care. We arrive on time, handle the heavy lifting, pack objects securely, and handle cleanups quickly.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2 w-full sm:w-auto">
            <Link
              to="/contact"
              className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:4039215240"
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>(403) 921-5240</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
