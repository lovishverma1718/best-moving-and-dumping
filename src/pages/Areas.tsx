import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Check, Phone, ArrowRight, ShieldCheck } from "lucide-react";

export default function Areas() {
  const [activeArea, setActiveArea] = useState<string>("calgary");

  const regions = [
    {
      id: "calgary",
      name: "Calgary",
      tagline: "Metro Calgary Core & Quadrants",
      desc: "We serve all quadrants of Calgary (Northwest, Northeast, Southwest, Southeast) with highly organized residential and commercial logistics. From high-rise downtown condo moves to suburban estate hauling, we deliver premium service.",
      highlights: [
        "Downtown commercial building specialists",
        "Punctual crews across all quadrants",
        "Local knowledge of parking permits and elevator bookings",
        "Fully equipped moving trucks with tailgates",
      ],
      junkRemoval: "Complete household junk hauling and furniture removals.",
      cta: "Schedule Calgary Move",
    },
    {
      id: "chestermere",
      name: "Chestermere",
      tagline: "Lakeside Community moving & dumping",
      desc: "Chestermere residents count on us for friendly, fast, and secure relocations. We specialize in household moving and lakefront estate cleanouts. We sort and recycle waste responsibly.",
      highlights: [
        "Lakefront residential moving coordinates",
        "Large estate cleanouts & furniture hauls",
        "Same-day or next-day junk removal options",
        "No hidden travel distance fees",
      ],
      junkRemoval: "Furniture assembly, garage dumping, and waste sorting.",
      cta: "Book Chestermere Service",
    },
    {
      id: "airdrie",
      name: "Airdrie",
      tagline: "North Calgary suburban hubs",
      desc: "Serving Airdrie and North Calgary communities with premium care. Our team manages family house moves, apartment relocations, and office setup systems. We arrive with protective gear.",
      highlights: [
        "Suburban home moving specialists",
        "Reliable furniture assembly & disassembly",
        "Fast disposal of heavy home appliances",
        "Licensed and WCB protected crew",
      ],
      junkRemoval: "Appliance disposal, renovation debris sorting, and yard cleanups.",
      cta: "Book Airdrie Movers",
    },
    {
      id: "okotoks",
      name: "Okotoks",
      tagline: "South Calgary foothill communities",
      desc: "We deliver full-scale residential moving, commercial furniture setups, and estate dumping to Okotoks and surrounding foothills. We offer reliable scheduling and friendly staff.",
      highlights: [
        "Foothills & South Calgary transport logistics",
        "Highly competitive rates with clear contracts",
        "Delicate packing of antiques and heavy objects",
        "Eco-friendly donation transfers to local charities",
      ],
      junkRemoval: "Old furniture cleanup, appliance recycling, and basement dumps.",
      cta: "Book Okotoks Service",
    },
    {
      id: "nearby",
      name: "Nearby Communities",
      tagline: "Cochrane, High River & Strathmore",
      desc: "We extend our premium moving and disposal services to neighboring towns including Cochrane, High River, Strathmore, and rural Calgary counties. Call to coordinate rural scheduling.",
      highlights: [
        "Extended rural moving and haulage coordinates",
        "Flexible dispatch schedules for outer communities",
        "Complete disposal, furniture setups, and cleanup",
        "Licensed cargo protection guarantees",
      ],
      junkRemoval: "Construction waste removal and comprehensive junk hauling.",
      cta: "Get Outer Area Quote",
    },
  ];

  const currentRegion = regions.find((r) => r.id === activeArea) || regions[0];

  return (
    <div className="relative">
      {/* 1. AREAS HERO */}
      <section className="relative pt-40 pb-28 bg-brand-navy text-white overflow-hidden flex items-center min-h-[70vh]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center gap-6">
          {/* Badge Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-brand-navy/60 border border-white/10 rounded-full backdrop-blur-md"
          >
            <MapPin className="w-4 h-4 text-brand-orange" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">Our Service Areas</span>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-5xl leading-[1.2] text-white"
          >
            We provide premium<br />
            <span className="text-brand-orange">residential moving, commercial relocations,</span><br />
            and <span className="text-brand-orange">eco-friendly waste disposal</span><br />
            across the Calgary region.
          </motion.h1>
          
          {/* Orange Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-16 h-[3px] bg-brand-orange mx-auto mt-2"
          />

          {/* Call-to-action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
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

      {/* 2. COVERAGE SECTION (Map & Detail Columns) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Interactive SVG Visualization */}
          <div className="lg:col-span-6 flex flex-col gap-6 w-full">
            <div className="text-left">
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Coverage Map</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-4">Interactive Coverage Zone</h2>
              <p className="text-brand-charcoal/70 text-sm mt-2">Select a municipality to display service details and local highlights.</p>
            </div>

            {/* Custom Premium SVG Map Visualization */}
            <div className="bg-brand-light border border-brand-border rounded-3xl p-6 shadow-inner relative flex justify-center items-center overflow-hidden aspect-[4/3] bg-radial from-white to-brand-light">
              <svg viewBox="0 0 500 500" className="w-full h-full max-h-[380px] text-brand-navy">
                {/* Outer Ring / Bounds */}
                <circle cx="250" cy="250" r="220" fill="none" stroke="#E6E8EB" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="250" cy="250" r="140" fill="none" stroke="#E6E8EB" strokeWidth="1" />

                {/* Connection lines from Calgary core to surrounding communities */}
                <path d="M250 250 L250 80" stroke="#15314B" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="4 4" /> {/* Calgary to Airdrie */}
                <path d="M250 250 L400 250" stroke="#15314B" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="4 4" /> {/* Calgary to Chestermere */}
                <path d="M250 250 L250 420" stroke="#15314B" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="4 4" /> {/* Calgary to Okotoks */}
                <path d="M250 250 L100 220" stroke="#15314B" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="4 4" /> {/* Calgary to Cochrane */}

                {/* Nearby Regions Group */}
                <g onClick={() => setActiveArea("nearby")} className="cursor-pointer group">
                  <path d="M 80 180 A 100 100 0 0 1 120 120" fill="none" stroke={activeArea === "nearby" ? "#F58220" : "#A6AEB5"} strokeWidth="5" className="transition-all" />
                  <circle cx="100" cy="220" r="12" fill={activeArea === "nearby" ? "#F58220" : "#15314B"} className="transition-colors duration-300" />
                  <text x="75" y="248" fontSize="11" fontWeight="bold" fill={activeArea === "nearby" ? "#F58220" : "#15314B"}>Cochrane</text>
                </g>

                {/* Airdrie (North) */}
                <g onClick={() => setActiveArea("airdrie")} className="cursor-pointer group">
                  <circle cx="250" cy="80" r="16" fill={activeArea === "airdrie" ? "#F58220" : "#15314B"} className="transition-colors duration-300" />
                  <text x="250" y="52" textAnchor="middle" fontSize="12" fontWeight="extrabold" fill={activeArea === "airdrie" ? "#F58220" : "#15314B"}>Airdrie (North)</text>
                  <circle cx="250" cy="80" r="24" fill="none" stroke="#F58220" strokeWidth="2" strokeOpacity={activeArea === "airdrie" ? "0.8" : "0"} className="animate-ping" />
                </g>

                {/* Chestermere (East) */}
                <g onClick={() => setActiveArea("chestermere")} className="cursor-pointer group">
                  <circle cx="400" cy="250" r="16" fill={activeArea === "chestermere" ? "#F58220" : "#15314B"} className="transition-colors duration-300" />
                  <text x="400" y="282" textAnchor="middle" fontSize="12" fontWeight="extrabold" fill={activeArea === "chestermere" ? "#F58220" : "#15314B"}>Chestermere (East)</text>
                  <circle cx="400" cy="250" r="24" fill="none" stroke="#F58220" strokeWidth="2" strokeOpacity={activeArea === "chestermere" ? "0.8" : "0"} className="animate-ping" />
                </g>

                {/* Okotoks (South) */}
                <g onClick={() => setActiveArea("okotoks")} className="cursor-pointer group">
                  <circle cx="250" cy="420" r="16" fill={activeArea === "okotoks" ? "#F58220" : "#15314B"} className="transition-colors duration-300" />
                  <text x="250" y="452" textAnchor="middle" fontSize="12" fontWeight="extrabold" fill={activeArea === "okotoks" ? "#F58220" : "#15314B"}>Okotoks (South)</text>
                  <circle cx="250" cy="420" r="24" fill="none" stroke="#F58220" strokeWidth="2" strokeOpacity={activeArea === "okotoks" ? "0.8" : "0"} className="animate-ping" />
                </g>

                {/* Calgary (Core Center) */}
                <g onClick={() => setActiveArea("calgary")} className="cursor-pointer group">
                  <circle cx="250" cy="250" r="30" fill={activeArea === "calgary" ? "#F58220" : "#15314B"} className="transition-colors duration-300 shadow-lg" />
                  <text x="250" y="254" textAnchor="middle" fontSize="12" fontWeight="black" fill="#FFFFFF">Calgary</text>
                  <circle cx="250" cy="250" r="42" fill="none" stroke={activeArea === "calgary" ? "#F58220" : "#15314B"} strokeWidth="2" strokeOpacity="0.4" />
                </g>

                <text x="360" y="40" fontSize="10" fill="#A6AEB5" fontWeight="semibold">CALGARY REGION</text>
              </svg>

              {/* Floating Map Legend */}
              <div className="absolute bottom-4 right-4 bg-white/90 px-3.5 py-2 border border-brand-border rounded-xl text-[10px] font-bold text-brand-navy flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange inline-block" />
                  <span>Selected Hub</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-navy inline-block" />
                  <span>Service Cities</span>
                </div>
              </div>
            </div>

            {/* Quick Navigation Tabs */}
            <div className="flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => setActiveArea(reg.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all ${
                    activeArea === reg.id
                      ? "bg-brand-navy border-brand-navy text-white"
                      : "bg-white border-brand-border hover:bg-brand-light text-brand-navy"
                  }`}
                >
                  {reg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-6 text-left flex flex-col gap-6 justify-center">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full self-start">
              {currentRegion.tagline}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Best Moving in {currentRegion.name}
            </h2>
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              {currentRegion.desc}
            </p>

            <div className="border-t border-brand-border pt-6">
              <h4 className="font-bold text-brand-navy text-sm uppercase tracking-wider mb-4">Local Service Highlights</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentRegion.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-brand-charcoal/90">
                    <Check className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-light border border-brand-border p-5 rounded-2xl">
              <span className="block text-xs font-bold text-brand-navy uppercase tracking-wider">Junk & Furniture Disposal</span>
              <p className="text-xs sm:text-sm text-brand-charcoal/70 mt-1.5">{currentRegion.junkRemoval}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
              <Link
                to="/contact"
                className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold text-center px-6 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <span>{currentRegion.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:4039215240"
                className="border border-brand-navy hover:bg-brand-navy hover:text-white text-brand-navy font-bold text-center px-6 py-3.5 rounded-full flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                <span>Call (403) 921-5240</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUST BANNER WITH LOCAL IMAGE */}
      <section className="py-24 bg-brand-light border-y border-brand-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-white border border-brand-border px-4 py-1.5 rounded-full">Calgary Local Crew</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-4 tracking-tight">
                Our Fleet Cover the Entire Calgary Metropolitan Area
              </h2>
            </div>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              Whether you are moving across the street in Bridgeland, setting up commercial offices in Quarry Park, or clearing attic trash in Airdrie, Best Moving & Dumping coordinates swift dispatch services.
            </p>
            
            <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
              We travel equipped with loading dollies, mattress covers, cardboard packing boxes, and heavy straps. Our crews are trained to handle tricky municipal street parking and complex condo logistics.
            </p>

            <div className="flex items-center gap-3 mt-2 bg-white border border-brand-border p-4 rounded-2xl w-fit">
              <ShieldCheck className="w-6 h-6 text-brand-orange" />
              <span className="text-xs sm:text-sm font-bold text-brand-navy">Licensed transport and certified waste cleanup.</span>
            </div>
          </div>

          {/* Right Column image */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]">
              <img
                src="/image13.png"
                alt="Calgary service trucks Best Moving & Dumping"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="bg-brand-navy text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Need Service Outside Calgary limits?</h2>
          <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed">
            We routinely service outer Albertan communities. Get in touch to check driver schedules and get transparent mileage-based estimates.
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
              <span>Call (403) 921-5240</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
