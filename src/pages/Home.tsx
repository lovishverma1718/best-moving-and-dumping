import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Truck,
  Building,
  Leaf,
  Calendar,
  Star,
  Plus,
  Minus,
  CheckCircle,
  Phone,
  ArrowRight,
  Sparkles,
  Users,
  DollarSign,
  Package,
  Wrench,
  Clock,
  ChevronRight,
} from "lucide-react";

// Framer motion variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};


export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const trustMetrics = [
    { title: "Licensed & Insured", desc: "100% liability coverage", icon: Shield },
    { title: "Locally Owned", desc: "Proudly serving Calgary", icon: Users },
    { title: "Eco-Friendly Disposal", desc: "Up to 80% recycled/donated", icon: Leaf },
    { title: "Fast Response Times", desc: "Same-day options available", icon: Clock },
  ];

  const trustBarIcons = [
    { label: "Licensed & Insured", icon: Shield },
    { label: "Fully Equipped", icon: Truck },
    { label: "Residential & Commercial", icon: Building },
    { label: "Eco-Friendly Disposal", icon: Leaf },
    { label: "Fast Scheduling", icon: Calendar },
    { label: "Locally Trusted", icon: CheckCircle },
  ];

  const services = [
    {
      title: "Residential Moving",
      desc: "Full-service house and apartment relocations, handled with premium care and structured packing.",
      image: "/image5.png",
      icon: Users,
    },
    {
      title: "Commercial Moving",
      desc: "Efficient office and retail relocation services designed to minimize company downtime.",
      image: "/image12.png",
      icon: Building,
    },
    {
      title: "Junk Removal & Disposal",
      desc: "Fast cleanup and hauling of unwanted items, clutter, and residential construction waste.",
      image: "/image2.png",
      icon: Leaf,
    },
    {
      title: "Appliance & Furniture Disposal",
      desc: "Responsible recycling and removal of heavy refrigerators, dryers, sofas, and mattresses.",
      image: "/image10.png",
      icon: Truck,
    },
    {
      title: "Furniture Assembly / Disassembly",
      desc: "Expert teardown and setup of complex modern wardrobes, bed frames, and workspaces.",
      image: "/image9.png",
      icon: Wrench,
    },
    {
      title: "Construction Debris Cleanup",
      desc: "Heavy-duty loading and sorting of renovation waste, drywall, wood chunks, and debris.",
      image: "/image7.png",
      icon: Shield,
    },
  ];

  const whyChooseUsFeatures = [
    { title: "Experienced Team", desc: "Professionally trained movers who prioritize care and speed.", icon: Users },
    { title: "Safe Handling", desc: "Premium blankets, pads, and harnesses protect your items.", icon: Package },
    { title: "Affordable & Clear Pricing", desc: "No hidden charges or surprise surcharges.", icon: DollarSign },
    { title: "Fully Equipped Trucks", desc: "Large clean fleets with liftgates, straps, and dolly gear.", icon: Truck },
    { title: "Friendly Professionals", desc: "Respectful, hard-working, and community-centered staff.", icon: Sparkles },
    { title: "Reliable Scheduling", desc: "On-time guarantee with clear GPS notifications.", icon: Clock },
  ];

  const featuredServices = [
    {
      title: "Residential Moving Services",
      tagline: "Stress-Free House & Apartment Moves",
      desc: "Relocating your home shouldn't be exhausting. Our professional moving crew manages everything from organizing heavy boxes to disassembling furniture and loading the truck. We safeguard your floors, walls, and valuables with premium padding and specialized wraps.",
      bullets: ["Structured packing and sorting services", "Floor & wall protective blankets used", "Calgary & surrounding community transfers"],
      image: "/image5.png",
      link: "/services",
    },
    {
      title: "Commercial & Office Moving",
      tagline: "Seamless Corporate Relocations",
      desc: "Commercial moves require absolute precision. We collaborate with your project managers to schedule and execute offices, retail spaces, or warehouse transitions outside your business hours to prevent downtime and protect expensive equipment.",
      bullets: ["IT equipment and workstation handling", "After-hours and weekend scheduling", "Detailed inventory tracking"],
      image: "/image12.png",
      link: "/services",
    },
    {
      title: "Furniture Protection & Care",
      tagline: "Safeguarding Your Valued Assets",
      desc: "Every item is treated like a family heirloom. Our team utilizes custom thick-woven moving blankets, durable shrink-wraps, and custom strapping techniques to secure your belongings inside our trucks, preventing movement or damage during transport.",
      bullets: ["Thick-grade padded blankets", "Heavy-duty stretch wrap protection", "Secured tie-down logistics"],
      image: "/image6.png",
      link: "/services",
    },
    {
      title: "Loading & Transportation",
      tagline: "Optimized Logistics and Cargo Safety",
      desc: "Properly stacking a truck is an art. Our experienced loaders arrange and balance cargo to ensure safe transport along Alberta's highways. We use clean, modern vehicles inspected daily for reliable transport.",
      bullets: ["Balanced loading dynamics", "Daily truck maintenance audits", "Experienced professional drivers"],
      image: "/image7.png",
      link: "/services",
    },
    {
      title: "Junk Removal & Decluttering",
      tagline: "Reclaim Your Valuable Space",
      desc: "Clear out the clutter without lifting a finger. From old mattress disposal to estate cleanouts and backyard cleaning, we haul away unwanted junk and load it into our dump-truck systems. We prioritize donations and eco-friendly recycling.",
      bullets: ["Estate and garage cleanup", "Appliance and electronics recycling", "Eco-friendly disposal audits"],
      image: "/image2.png",
      link: "/services",
    },
    {
      title: "Appliance Disposal & Removal",
      tagline: "Heavy Lifting Done Right",
      desc: "Removing outdated washing machines, refrigerators, and ovens is dangerous. Our crew handles heavy appliance extractions using specialist dollies and straps, delivering items to eco-conscious recycling plants across Calgary.",
      bullets: ["Washing machine and dryer hauling", "Refrigerator & freezer safe recovery", "Freon appliance handling standard"],
      image: "/image10.png",
      link: "/services",
    },
  ];

  const processSteps = [
    { number: "01", title: "Request a Quote", desc: "Contact us online or call for a transparent, upfront pricing breakdown based on your project requirements." },
    { number: "02", title: "Schedule Your Service", desc: "Select a date and time slot that fits your schedule. We offer flexible times and rapid bookings." },
    { number: "03", title: "Professional Service", desc: "Our uniform crew arrives on time, fully prepped with blankets, dollies, and trucks to handle the labor." },
    { number: "04", title: "Eco-Friendly Delivery", desc: "We transport your items safely to your new location, or sort waste for recycling and charity donation." },
  ];

  const testimonials = [
    {
      quote: "Best Moving & Dumping made our move from Calgary to Okotoks incredibly simple. They arrived exactly on time, protected our hardwood floors, and assembled all our complex beds in no time. Unbelievable service quality!",
      author: "Sarah K.",
      location: "Okotoks, AB",
      service: "Residential Moving & Assembly",
      stars: 5,
    },
    {
      quote: "We needed to clear out a large warehouse containing old industrial desks and broken equipment. They sorted everything, donated the usable tables, and disposed of the trash responsibly. Extremely fast and transparent pricing.",
      author: "Marcus T.",
      location: "Calgary, AB",
      service: "Commercial Junk Removal",
      stars: 5,
    },
    {
      quote: "Super friendly crew! They took extra care of our dining table and piano. No scratches, no hidden fees, and they finished ahead of schedule. I would highly recommend them to anyone looking for stress-free local movers.",
      author: "Elena R.",
      location: "Airdrie, AB",
      service: "Local Household Move",
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: "How much does moving or junk removal cost?",
      a: "Our rates are competitive and transparent. For moving, pricing depends on the size of the load, number of crew required, and travel distance. For junk removal, we price based on how much space your items occupy in our trucks. We provide free, detailed quotes beforehand so there are no surprises.",
    },
    {
      q: "Do you offer same-day moving or junk removal?",
      a: "Yes! Depending on our daily booking schedule, we frequently accommodate same-day or next-day services in Calgary and surrounding areas. Call us early in the morning at (403) 921-5240 to secure urgent slots.",
    },
    {
      q: "Are you fully licensed and insured?",
      a: "Absolutely. We are fully licensed by local regulatory boards and carry comprehensive liability insurance and cargo protection. Our crew is also fully covered by worker safety insurance, giving you complete peace of mind.",
    },
    {
      q: "Do you move offices and commercial properties?",
      a: "Yes, we specialize in commercial relocations. We handle office furniture, filing systems, electronics, and warehouse inventories. We can organize commercial moves during evenings or weekends to prevent business disruptions.",
    },
    {
      q: "Can you remove unwanted furniture and appliances?",
      a: "Yes. Furniture and appliance removal is a core part of our business. We remove sofas, mattresses, tables, fridges, washing machines, and electronic waste. We load, haul, and dump or recycle them responsibly.",
    },
    {
      q: "What areas in Alberta do you serve?",
      a: "We are based in Calgary, Alberta. We proudly serve Calgary, Chestermere, Airdrie, Okotoks, High River, Cochrane, and all nearby rural communities.",
    },
    {
      q: "How do I get a free quote?",
      a: "Getting a quote is fast and simple. You can call us directly at (403) 921-5240, email us, or fill out our online contact form with details about your requirements. We'll respond with a transparent price estimate.",
    },
  ];

  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] pt-28 lg:pt-36 pb-16 flex items-center overflow-hidden bg-brand-light">
        {/* Subtle decorative background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e6e8eb_1px,transparent_1px),linear-gradient(to_bottom,#e6e8eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            {/* Floating Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-navy/5 border border-brand-navy/10 rounded-full w-fit"
            >
              <Sparkles className="w-4 h-4 text-brand-orange" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-navy">Serving Calgary & Surrounding Areas</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-brand-navy leading-[1.1] tracking-tight"
            >
              Reliable Moving & Junk Removal Services You Can Count On
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg text-brand-charcoal/80 leading-relaxed max-w-xl"
            >
              From residential and commercial moves to furniture removal, appliance disposal, and construction cleanup, Best Moving & Dumping delivers dependable service with care, efficiency, and transparent pricing.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2"
            >
              <Link
                to="/contact"
                className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold px-8 py-4 rounded-full flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:4039215240"
                className="flex items-center justify-center gap-3 border-2 border-brand-navy hover:bg-brand-navy hover:text-white text-brand-navy font-bold px-8 py-4 rounded-full transition-all duration-200"
              >
                <Phone className="w-5 h-5 text-brand-orange" />
                <span>Call (403) 921-5240</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative w-full"
          >
            {/* Main Image Card with Shadow and Border */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group aspect-[4/3] sm:aspect-square lg:aspect-[4/5]">
              <img
                src="/image11.png"
                alt="Professional Moving Truck Calgary"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
            </div>

            {/* Float Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-brand-border p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[200px] hidden sm:flex">
              <div className="bg-brand-orange/15 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <span className="block font-extrabold text-brand-navy text-lg leading-none">100%</span>
                <span className="text-xs text-brand-charcoal/70 font-semibold">Care & Safety Audit Guarantee</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. TRUST METRIC CARDS OVERLAY */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent h-20 pointer-events-none hidden lg:block" />
      </section>

      {/* Trust Cards Section */}
      <section className="relative -mt-10 z-20 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustMetrics.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="bg-white border border-brand-border rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4"
              >
                <div className="bg-brand-light p-3 rounded-xl border border-brand-border">
                  <IconComponent className="w-6 h-6 text-brand-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy text-sm sm:text-base leading-snug">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-brand-charcoal/70 mt-1">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. TRUST BAR */}
      <section className="bg-brand-light border-y border-brand-border/60 py-10 mt-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center text-center">
            {trustBarIcons.map((bar, i) => {
              const Icon = bar.icon;
              return (
                <div key={i} className="flex flex-col sm:flex-row items-center justify-center gap-2.5 text-brand-navy/70">
                  <Icon className="w-5 h-5 text-brand-orange flex-shrink-0" />
                  <span className="text-xs md:text-sm font-semibold tracking-wide">{bar.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW (Asymmetric Premium Grid) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Our Capabilities</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mt-4 tracking-tight">
              Premium Services Tailored For Calgary
            </h2>
            <p className="text-base sm:text-lg text-brand-charcoal/80 mt-4 leading-relaxed">
              Whether you need to move a multi-story office workspace, clear construction renovation waste, or relocate a family residence, we provide certified expertise.
            </p>
          </div>

          {/* Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((svc, index) => {
              const SvcIcon = svc.icon;
              // Asymmetric style offsets for premium feel
              const isMiddle = index % 3 === 1;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover="hover"
                  custom={index}
                  className={`bg-brand-light rounded-3xl overflow-hidden border border-brand-border/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between ${
                    isMiddle ? "lg:-translate-y-4" : ""
                  }`}
                >
                  <div className="relative group overflow-hidden aspect-[16/10] w-full bg-brand-navy">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 p-3 rounded-2xl shadow-md border border-brand-border">
                      <SvcIcon className="w-5 h-5 text-brand-orange" />
                    </div>
                    {/* Orange accent line bottom of image */}
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-orange transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </div>

                  <div className="p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-brand-navy leading-snug">{svc.title}</h3>
                      <p className="text-brand-charcoal/70 text-sm mt-3 leading-relaxed">{svc.desc}</p>
                    </div>
                    <div className="mt-6 pt-6 border-t border-brand-border/60">
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-brand-orange font-bold text-xs sm:text-sm hover:gap-3 transition-all duration-200"
                      >
                        <span>Learn More</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (Editorial split layout) */}
      <section className="py-24 bg-brand-light border-y border-brand-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group aspect-[4/3] lg:aspect-[3/4]">
              <img
                src="/image3.png"
                alt="Best Moving & Dumping team Calgary"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                loading="lazy"
              />
            </div>
            {/* Absolute Trust Tag */}
            <div className="absolute top-6 -right-6 bg-brand-navy text-white px-6 py-4 rounded-2xl shadow-xl hidden sm:block border border-white/10 max-w-[220px]">
              <span className="block font-black text-brand-orange text-3xl">4.9/5</span>
              <span className="text-xs font-semibold text-white/80 leading-normal block mt-1">Average customer rating across Calgary</span>
            </div>
          </motion.div>

          {/* Right Column Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full">Our Difference</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mt-4 tracking-tight">
                Why Calgary Chooses Best Moving & Dumping
              </h2>
              <p className="text-brand-charcoal/80 mt-4 leading-relaxed text-base sm:text-lg">
                We've built our reputation on simple values: transparent communication, careful item protection, and showing up with smiles ready to work. We are professional helpers dedicated to streamlining your logistics.
              </p>
            </div>

            {/* Feature Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {whyChooseUsFeatures.map((feat, index) => {
                const FeatIcon = feat.icon;
                return (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="bg-white border border-brand-border p-2.5 rounded-xl text-brand-orange flex-shrink-0 shadow-sm">
                      <FeatIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy text-base leading-snug">{feat.title}</h4>
                      <p className="text-sm text-brand-charcoal/70 mt-1">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. FEATURED SERVICE SECTIONS (Alternating Editorial Sections) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-28">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Spotlight Features</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mt-4 tracking-tight">
              Crafted To Handle Any Task
            </h2>
          </div>

          {featuredServices.map((feat, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Image Col (Left on Even, Right on Odd) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-6 w-full ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-xl bg-brand-light aspect-[4/3] sm:aspect-[16/10] border border-brand-border group">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                      loading="lazy"
                    />
                  </div>
                </motion.div>

                {/* Content Col */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-6 flex flex-col gap-5 text-left ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div>
                    <span className="text-brand-orange font-bold text-xs sm:text-sm tracking-wider uppercase">{feat.tagline}</span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-2 leading-tight tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-brand-charcoal/80 text-sm sm:text-base mt-4 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2.5 mt-2">
                    {feat.bullets.map((bullet, bidx) => (
                      <li key={bidx} className="flex items-center gap-3 text-sm text-brand-charcoal/95">
                        <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0" />
                        <span className="font-medium">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <Link
                      to={feat.link}
                      className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-orange text-white hover:text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. MOVING PROCESS (Horizontal Timeline) */}
      <section className="py-24 bg-brand-light border-y border-brand-border/60 overflow-hidden relative">
        {/* Subtle timeline track line */}
        <div className="absolute top-[48%] left-0 right-0 h-[2px] bg-brand-navy/10 hidden lg:block" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full">Streamlined Step-by-Step</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mt-4 tracking-tight">
              Our Professional Process
            </h2>
            <p className="text-sm sm:text-base text-brand-charcoal/70 mt-3">
              We coordinate transparent scheduling and clean executing systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="bg-white border border-brand-border rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="text-3xl font-black text-brand-orange/20 absolute top-6 right-8 font-display">
                    {step.number}
                  </div>
                  
                  {/* Step Icon or visual indicator */}
                  <div className="bg-brand-navy w-12 h-12 rounded-2xl flex items-center justify-center text-white text-base font-bold mb-6">
                    {idx + 1}
                  </div>

                  <h3 className="font-extrabold text-brand-navy text-lg leading-snug">{step.title}</h3>
                  <p className="text-brand-charcoal/70 text-sm mt-3 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-orange/10 px-4 py-1.5 rounded-full">Calgary Reviews</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy mt-4 tracking-tight">
              Client Feedback Speak Volumes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="bg-brand-light border border-brand-border/80 rounded-3xl p-8 shadow-sm flex flex-col justify-between"
              >
                <div className="flex flex-col gap-4">
                  {/* Stars */}
                  <div className="flex gap-1 text-brand-orange">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-brand-charcoal/80 text-sm sm:text-base italic leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-brand-border/60 flex items-center gap-4">
                  {/* Avatar Placeholder */}
                  <div className="w-12 h-12 rounded-full bg-brand-navy/15 flex items-center justify-center text-brand-navy font-bold text-lg font-display">
                    {test.author[0]}
                  </div>
                  <div>
                    <span className="block font-bold text-brand-navy text-sm sm:text-base">{test.author}</span>
                    <span className="text-xs text-brand-charcoal/50 font-semibold uppercase">{test.location} • {test.service}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-24 bg-brand-light border-y border-brand-border/60">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-xs sm:text-sm bg-brand-navy/5 px-4 py-1.5 rounded-full">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-brand-charcoal/70 text-sm mt-3">
              Find answers to core operational and scheduling policies.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-brand-border rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-brand-navy text-base sm:text-lg hover:bg-brand-light/20 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="p-1 rounded-full bg-brand-light border border-brand-border text-brand-orange ml-4 flex-shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-brand-charcoal/80 text-sm sm:text-base leading-relaxed border-t border-brand-border/60 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="relative py-28 text-white overflow-hidden bg-brand-navy">
        {/* Underlay Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/image14.png"
            alt="Best Moving Calgary Crew CTA"
            className="w-full h-full object-cover opacity-25"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* CTA Glass Card */}
          <div className="lg:col-span-8 text-left">
            <span className="text-brand-orange font-bold text-sm tracking-wider uppercase">Contact Best Moving & Dumping</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 tracking-tight leading-tight max-w-xl">
              Ready for a Stress-Free Move?
            </h2>
            <p className="text-white/80 text-base sm:text-lg mt-4 leading-relaxed max-w-xl">
              Enjoy reliable, transparently priced household moving, commercial business shifts, and garbage cleanup. Call us today for friendly, guaranteed booking services.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-4 w-full">
            <Link
              to="/contact"
              className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold text-center py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-colors shadow-lg"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:4039215240"
              className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-bold text-center py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-colors"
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
