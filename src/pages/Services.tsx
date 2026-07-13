import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Building,
  ShieldAlert,
  Truck,
  Trash2,
  Wrench,
  Hammer,
  Recycle,
  CheckCircle,
  Phone,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Residential Moving Services",
      tagline: "Careful household relocations",
      desc: "Relocating your home shouldn't be exhausting. Our professional moving crew manages everything from organizing heavy boxes to disassembling furniture and loading the truck. We safeguard your floors, walls, and valuables with premium padding and specialized wraps.",
      benefits: [
        "Delicate wrapping of fragile decor, glass, and mirrors.",
        "Equipped with premium floor runners to protect hardwood and tiles.",
        "Structured loading strategies to prevent shifts during transport.",
      ],
      useCases: ["Single-family house relocations", "Apartment and condo transfers", "Senior moving assistance", "Townhouse and duplex moving"],
      image: "/image5.png",
      icon: Users,
    },
    {
      title: "Commercial & Office Moving",
      tagline: "Efficient office and retail relocations",
      desc: "Commercial moves require absolute precision. We collaborate with your project managers to schedule and execute offices, retail spaces, or warehouse transitions outside your business hours to prevent downtime and protect expensive equipment.",
      benefits: [
        "Careful transit of workstation IT hubs and server screens.",
        "After-hours and weekend availability to keep your business operating.",
        "Detailed tracking labels to map desk contents to new destinations.",
      ],
      useCases: ["Corporate offices & desk arrays", "Retail shop inventory transfers", "Medical and clinic apparatus shifts", "Warehouse inventory staging"],
      image: "/image12.png",
      icon: Building,
    },
    {
      title: "Furniture Protection & Blanket Wraps",
      tagline: "Professional packing and care",
      desc: "Every item is treated like a family heirloom. Our team utilizes custom thick-woven moving blankets, durable shrink-wraps, and custom strapping techniques to secure your belongings inside our trucks, preventing movement or damage during transport.",
      benefits: [
        "Thick double-stitched fabric blankets to cushion surfaces.",
        "Industrial stretch shrink wrap to lock drawers and doors shut.",
        "Custom straps and anchor brackets inside every truck.",
      ],
      useCases: ["Delicate wooden dining table arrays", "Leather sofas and upholstered chairs", "Heavy cabinets and display hutches", "Valuable art frames and monitors"],
      image: "/image6.png",
      icon: ShieldAlert,
    },
    {
      title: "Loading & Safe Transportation",
      tagline: "Optimized logistics and cargo safety",
      desc: "Properly stacking a truck is an art. Our experienced loaders arrange and balance cargo to ensure safe transport along Alberta's highways. We use clean, modern vehicles inspected daily for reliable transport.",
      benefits: [
        "Weight-balanced stacking to ensure smooth driving mechanics.",
        "Movers trained in complex vertical stack strategies.",
        "Inspected fleet vehicles featuring pneumatic lift systems.",
      ],
      useCases: ["Inter-community cargo transit", "Multi-truck household movements", "Heavy vault and safe loading", "Consolidated commercial freights"],
      image: "/image7.png",
      icon: Truck,
    },
    {
      title: "Junk Removal & Clutter Hauling",
      tagline: "Fast garage and property cleanouts",
      desc: "Clear out the clutter without lifting a finger. From old mattress disposal to estate cleanouts and backyard cleaning, we haul away unwanted junk and load it into our dump-truck systems. We prioritize donations and eco-friendly recycling.",
      benefits: [
        "Complete cleanups where we load, sweep, and sweep again.",
        "Direct separation of trash, recycling, and donation loads.",
        "Clear volume-based rates so you pay only for truck space used.",
      ],
      useCases: ["Garage, attic, and basement decluttering", "Estate cleanup and sorting", "Landlord cleanouts after tenant lease ends", "Yard waste and brush collection"],
      image: "/image2.png",
      icon: Trash2,
    },
    {
      title: "Appliance Disposal & Recycling",
      tagline: "Heavy lifting and ethical disposal",
      desc: "Removing outdated washing machines, refrigerators, and ovens is dangerous. Our crew handles heavy appliance extractions using specialist dollies and straps, delivering items to eco-conscious recycling plants across Calgary.",
      benefits: [
        "Heavy-duty dollies and strap harnesses to protect doors and floors.",
        "Eco-conscious delivery to metal processing and recycling yards.",
        "Safe handling of refrigerator Freon coolant systems.",
      ],
      useCases: ["Refrigerators & freezer removals", "Washing machines and dryer extractions", "Ovens, stoves, and range hood hauls", "Commercial appliance teardowns"],
      image: "/image10.png",
      icon: Recycle,
    },
    {
      title: "Furniture Assembly / Disassembly",
      tagline: "Expert teardown and setup systems",
      desc: "Save hours of frustration and prevent damage to fasteners. Our movers come prepared with professional toolkits to quickly take apart complex bed frames, office desks, and wardrobes before the move, and reassemble them at your new address.",
      benefits: [
        "Movers equipped with comprehensive power and hand tools.",
        "Careful categorization of screws, brackets, and dowels in baggies.",
        "Correct torque settings to prevent strip out of furniture panels.",
      ],
      useCases: ["Complex IKEA IKEA Pax or desk setups", "Heirloom wood dining tables & beds", "Office workstation partitions", "Exercise machines and gym racks"],
      image: "/image9.png",
      icon: Wrench,
    },
    {
      title: "Construction Debris Cleanup",
      tagline: "Renovation waste sorting and loading",
      desc: "Clean up your residential construction site, basement overhaul, or kitchen renovation zone. We load heavy chunks of drywall, tiles, wood studs, and scrap metal into our dump trucks, keeping your site safe and clean.",
      benefits: [
        "Professional grade shovels, bags, and loaders on site.",
        "Quick loading of drywall scraps, wood frames, and concrete chunks.",
        "Flexible dispatch schedules to match contractor timelines.",
      ],
      useCases: ["Home bathroom and kitchen remodeling waste", "Drywall scrap and framing wood loading", "Old flooring and carpet roll disposal", "Contractor post-job cleanup support"],
      image: "/image8.png",
      icon: Hammer,
    },
  ];

  return (
    <div className="relative">
      {/* 1. SERVICES HERO */}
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
            <ShieldAlert className="w-4 h-4 text-brand-orange" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">Our Services. Our Promise.</span>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-5xl leading-[1.2] text-white"
          >
            From house moving to<br />
            <span className="text-brand-orange">heavy appliance disposal,</span> we deliver<br />
            transparently priced, highly<br />
            coordinated solutions <span className="text-brand-orange">across Calgary.</span>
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
            From house moving to heavy appliance disposal, we deliver transparently priced, highly coordinated solutions across Calgary.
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

      {/* 2. DETAILED SERVICES CATALOG (Alternating rhythm) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-32">
          {servicesList.map((svc, index) => {
            const isEven = index % 2 === 0;
            const SvcIcon = svc.icon;
            
            return (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center scroll-mt-24"
                id={svc.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}
              >
                {/* Image (Left on Even, Right on Odd) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-6 w-full ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[16/10] border border-brand-border bg-brand-light group">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-brand-navy p-3.5 rounded-2xl shadow-lg border border-white/10 text-white">
                      <SvcIcon className="w-5 h-5 text-brand-orange" />
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-6 flex flex-col gap-6 text-left ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div>
                    <span className="text-brand-orange font-bold text-xs sm:text-sm tracking-wider uppercase">{svc.tagline}</span>
                    <h2 className="text-3xl font-extrabold text-brand-navy mt-2 leading-tight tracking-tight">
                      {svc.title}
                    </h2>
                    <p className="text-brand-charcoal/80 text-sm sm:text-base mt-4 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-brand-navy mb-3">Key Benefits</h4>
                    <ul className="flex flex-col gap-2.5">
                      {svc.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-start gap-3 text-sm text-brand-charcoal/90">
                          <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Use Cases */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-brand-navy mb-3">Common Use Cases</h4>
                    <div className="flex flex-wrap gap-2">
                      {svc.useCases.map((uc, uidx) => (
                        <span
                          key={uidx}
                          className="bg-brand-light border border-brand-border text-brand-navy text-xs font-semibold px-3 py-1.5 rounded-lg"
                        >
                          {uc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 flex gap-4">
                    <Link
                      to="/contact"
                      className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold text-sm px-6 py-3.5 rounded-full flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FINAL SERVICES CTA */}
      <section className="bg-brand-light border-t border-brand-border py-20 text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">Looking for a Customized Package?</h2>
          <p className="text-brand-charcoal/80 text-sm sm:text-base max-w-xl leading-relaxed">
            Many moves are unique. We can combine household packing, heavy machinery transportation, storage delivery, and waste cleanup into a single transparent estimate.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2 w-full sm:w-auto">
            <Link
              to="/contact"
              className="bg-brand-navy hover:bg-brand-orange text-white hover:text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <span>Get Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:4039215240"
              className="border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-bold py-3.5 px-8 rounded-full flex items-center justify-center gap-2 transition-all"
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
