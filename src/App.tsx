import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Sparkles,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  CheckCircle2,
  Star,
  Waves,
  Droplets,
  Hammer,
  Leaf,
  Cpu,
  Quote,
  ArrowUpRight,
  Calendar,
  PenTool,
  Gem,
  Mail,
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// BRAND CONFIG - swap these values when you rebrand for a client.
// Everything in this block is the only thing you should need to
// change to re-skin the site for a new pool service company.
// ═══════════════════════════════════════════════════════════════

const BRAND = {
  name: 'Purefection Pools',
  tagline: 'Precision Pool Service',
  city: 'Madera',
  region: 'California',
  since: 2019,
  phone: '(559) 930-5280',
  phoneRaw: '5599305280',
  email: 'dan@purefectionpools.com',
  address: '14794 Hwy 41 Suite 22, Madera, CA 93636',
  license: 'Bonded & Insured',
  hours: 'Mon-Fri: 7am-5pm · Sat: by appointment',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  stats: {
    pools: 150,
    years: 6,
    weekly: 60,
    rating: 4.8,
  },
};

// Web3Forms access key - swap per client when going live.
const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

// ─── NAVBAR ─────────────────────────────────────────────────────

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Gallery', 'Process', 'Services', 'About', 'FAQ'];

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 rounded-full transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-xl py-2.5 shadow-[0_10px_40px_-12px_rgba(26,23,20,0.25)]'
          : 'bg-white/15 backdrop-blur-md py-4 border border-white/25'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#059669] flex items-center justify-center">
            <Waves size={18} className="text-[#f5f5f4]" />
          </div>
          <span className={`font-display text-xl tracking-tight ${isScrolled ? 'text-[#1f2937]' : 'text-white'}`}>
            {BRAND.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                isScrolled ? 'text-[#3a4555] hover:text-[#059669]' : 'text-white/90 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 bg-[#059669] text-[#f5f5f4] rounded-full text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#064e3b] transition-all shadow-lg shadow-[#059669]/20"
          >
            Get a Quote
          </a>
        </div>

        <button
          className={`md:hidden ${isScrolled ? 'text-[#1f2937]' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-0 right-0 bg-white rounded-3xl p-6 flex flex-col gap-1 md:hidden shadow-xl"
          >
            {[...links, 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="py-3 text-base text-[#1f2937] border-b border-[#1f2937]/5 last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── HERO ───────────────────────────────────────────────────────
// The single most important section on a pool service site.
// Full-bleed imagery, serif display headline, dual CTA, trust chips,
// and a recent-restoration glass card on the right to anchor the eye.

const Hero = () => {
  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
      {/* Full-bleed hero image with slow shimmer */}
      <div className="absolute inset-0 shimmer-slow">
        <img
          src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=2400&auto=format&fit=crop"
          alt={`Crystal-clear pool serviced weekly by ${BRAND.name} in ${BRAND.city}`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 hero-vignette" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-10 items-end pb-28 pt-32">
        {/* Copy column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="md:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark mb-7">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="text-[#a7f3d0] fill-[#a7f3d0]" />
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/90 font-medium">
              {BRAND.stats.rating} stars · Serving {BRAND.region} since {BRAND.since}
            </span>
          </div>

          <h1 className="font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight font-light mb-7">
            Pure water, <br />
            <em className="font-normal text-[#a7f3d0]">flawless service.</em>
          </h1>

          <p className="text-white/85 text-lg md:text-xl max-w-xl leading-relaxed font-light mb-10">
            {BRAND.name} runs precision routes across Madera, Fresno, and Clovis. Subscription pool care, equipment upgrades, automation, and tile work, dialed in by Dan and a crew obsessed with chemistry.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group px-7 py-4 bg-[#f5f5f4] text-[#1f2937] rounded-full font-semibold text-sm uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-white transition-all shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
            >
              Get a Free Quote
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#gallery"
              className="px-7 py-4 glass-dark text-white rounded-full font-semibold text-sm uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              See Recent Work
            </a>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 mt-10 text-white/70 text-sm">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#a7f3d0]" />
              {BRAND.license}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-[#a7f3d0]" />
              {BRAND.stats.weekly} weekly stops
            </span>
            <span className="flex items-center gap-2">
              <Gem size={15} className="text-[#a7f3d0]" />
              {BRAND.stats.pools}+ pools serviced
            </span>
          </div>
        </motion.div>

        {/* Recent restoration card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="hidden md:block md:col-span-5 md:justify-self-end w-full max-w-sm"
        >
          <div className="glass-dark rounded-3xl overflow-hidden">
            <div className="relative aspect-[5/4]">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop"
                alt="Recent green-to-clean pool restoration"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] text-white font-semibold">
                This Week's Save
              </div>
            </div>
            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#a7f3d0] mb-2">
                Recent Upgrade · Madera
              </p>
              <h3 className="font-display text-2xl text-white leading-tight mb-3">
                Hwy 41 Automation Retrofit
              </h3>
              <p className="text-white/75 text-sm leading-relaxed mb-5">
                Pentair IntelliCenter automation installed, variable-speed pump swapped, salt cell replaced. Owner runs the whole pool from their phone now, and weekly visits keep it dialed in.
              </p>
              <a
                href="#gallery"
                className="inline-flex items-center gap-1.5 text-sm text-white font-medium group"
              >
                See the transformation
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/70 to-transparent" />
      </motion.div>
    </section>
  );
};

// ─── TRUST STRIP ────────────────────────────────────────────────

const TrustStrip = () => {
  const items = [
    'Pentair Authorized',
    'Hayward Service Pro',
    'Jandy Trained',
    'Bonded & Insured',
    'Subscription Plans',
    'Same-Week Start',
    'Photo Reports Every Visit',
  ];

  return (
    <section className="py-10 bg-[#1f2937] overflow-hidden border-y border-[#a7f3d0]/10">
      <div className="flex marquee-track gap-16 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-[#a7f3d0]/70 text-xs uppercase tracking-[0.3em] font-medium flex items-center gap-4"
          >
            <span className="w-1 h-1 rounded-full bg-[#a7f3d0]/40" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

// ─── GALLERY ────────────────────────────────────────────────────
// The primary selling tool for a pool service company:
// transformations, weekly routes, and equipment work.

const Gallery = () => {
  const projects = [
    {
      image:
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1600&auto=format&fit=crop',
      title: 'Hwy 41 Automation Retrofit',
      location: 'Madera, CA',
      tags: ['Pentair IntelliCenter', 'VS Pump', 'Salt Cell'],
      size: 'large',
    },
    {
      image:
        'https://images.unsplash.com/photo-1582610116397-edb318620f90?q=80&w=1600&auto=format&fit=crop',
      title: 'Woodward Park Weekly',
      location: 'Fresno, CA',
      tags: ['Weekly Service', 'Chemistry'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=1600&auto=format&fit=crop',
      title: 'Old Town Clovis Tile Reset',
      location: 'Clovis, CA',
      tags: ['Tile Restoration', 'Bead Blast'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1615394573835-e2b10cc35b9d?q=80&w=1600&auto=format&fit=crop',
      title: 'SLO Hillside Equipment Swap',
      location: 'San Luis Obispo, CA',
      tags: ['Pump Replacement', 'Filter Service'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1617850687395-620757feb1f3?q=80&w=1600&auto=format&fit=crop',
      title: 'Santa Maria Spa Care',
      location: 'Santa Maria, CA',
      tags: ['Spa Automation', 'Chemistry'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1600&auto=format&fit=crop',
      title: 'Madera Ranch Surface Remodel',
      location: 'Madera, CA',
      tags: ['Surface Remodel', 'Tile', 'Restart'],
      size: 'large',
    },
  ];

  return (
    <section id="gallery" className="py-28 md:py-36 px-6 bg-[#f5f5f4]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
              Recent Care
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-[#1f2937] tracking-tight font-light leading-[1.02]">
              Every pool, <em className="font-normal text-[#059669]">dialed&nbsp;in.</em>
            </h2>
          </div>
          <p className="text-[#3a4555] max-w-sm font-light leading-relaxed">
            A look at recent weekly routes, green-to-clean restorations, and equipment overhauls across the Valley. Every visit, photo-documented.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-[1.75rem] ${
                proj.size === 'large' ? 'md:col-span-4 aspect-[16/10]' : 'md:col-span-2 aspect-[4/5]'
              }`}
            >
              <img
                src={proj.image}
                alt={`${proj.title} pool service in ${proj.location}`}
                className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] via-[#1f2937]/10 to-transparent opacity-80" />
              <div className="absolute inset-0 p-7 md:p-9 flex flex-col justify-end">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#a7f3d0] mb-2 font-semibold">
                  {proj.location}
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-white leading-tight mb-3">
                  {proj.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-wider text-white/80 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#059669] font-semibold text-sm uppercase tracking-[0.2em] hover:gap-3 transition-all"
          >
            Get on the route
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── PROCESS ────────────────────────────────────────────────────

const Process = () => {
  const steps = [
    {
      num: '01',
      icon: Calendar,
      title: 'Free Walk-Through',
      description:
        "Dan or one of the senior techs comes out, tests your water, inspects your equipment, and quotes a flat monthly subscription. No pressure, no hidden fees.",
    },
    {
      num: '02',
      icon: PenTool,
      title: 'Easy Subscription',
      description:
        'One simple monthly plan tuned to your pool, equipment, and how you actually use it. Cancel anytime, no contracts, chemicals always included.',
    },
    {
      num: '03',
      icon: Droplets,
      title: 'Precision Visits',
      description:
        'Same tech, same day, every week. Brushing, vacuuming, baskets, full chemistry panel, filter check, and equipment inspection. Dialed in to the gram.',
    },
    {
      num: '04',
      icon: Sparkles,
      title: 'Photo-Reported',
      description:
        "After every visit you get a photo report with exactly what was done and what your numbers look like. If anything is off, we fix it on us.",
    },
  ];

  return (
    <section id="process" className="py-28 md:py-36 px-6 bg-[#1f2937] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a7f3d0] mb-5">
            How It Works
          </p>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight font-light leading-[1.02]">
            From first call to <em className="font-normal text-[#6ee7b7]">pure perfection.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-10 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              <div className="flex items-center justify-between mb-7">
                <span className="font-display text-[#a7f3d0]/20 text-7xl font-light">{step.num}</span>
                <div className="w-12 h-12 rounded-full border border-[#a7f3d0]/30 flex items-center justify-center">
                  <step.icon size={18} className="text-[#a7f3d0]" />
                </div>
              </div>
              <h3 className="font-display text-2xl mb-3">{step.title}</h3>
              <p className="text-white/65 font-light leading-relaxed text-[15px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ───────────────────────────────────────────────────

const Services = () => {
  const services = [
    {
      icon: Droplets,
      title: 'Weekly Maintenance Plans',
      description:
        'Subscription pool service tuned to your pool. Same tech, same day, every week. Brushing, vacuuming, baskets, chemistry, and chemicals included.',
    },
    {
      icon: Sparkles,
      title: 'Chemical Balancing',
      description:
        'Full water panel every visit. Chlorine, pH, alkalinity, calcium hardness, CYA, and salt dialed to manufacturer spec, not eyeballed.',
    },
    {
      icon: Cpu,
      title: 'Pool & Spa Automation',
      description:
        'Pentair, Hayward, and Jandy automation systems installed and tuned. Run pumps, heaters, lights, and salt cells from your phone.',
    },
    {
      icon: Hammer,
      title: 'Equipment Upgrades',
      description:
        'Variable-speed pumps, cartridge filters, heaters, salt cells, and full equipment pad rebuilds. Old gear out, efficient gear in.',
    },
    {
      icon: Gem,
      title: 'Surface & Tile Remodeling',
      description:
        'Waterline tile, coping, and full surface remodels. Calcium removal, bead blasting, and plaster restarts done in-house.',
    },
    {
      icon: Leaf,
      title: 'One-Time Service Calls',
      description:
        'Filter teardowns, equipment diagnostics, debris removal, backwashing, and pre-listing pool prep. No subscription required.',
    },
  ];

  return (
    <section id="services" className="py-28 md:py-36 px-6 bg-[#f5f5f4]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
            What We Do
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#1f2937] tracking-tight font-light leading-[1.02]">
            Subscription service to full <em className="font-normal text-[#059669]">remodels.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group bg-white/60 glass-light p-8 rounded-[1.5rem] hover:bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(14,116,144,0.25)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#059669]/10 flex items-center justify-center mb-6 group-hover:bg-[#059669] transition-colors duration-300">
                <s.icon size={22} className="text-[#059669] group-hover:text-[#f5f5f4] transition-colors duration-300" />
              </div>
              <h3 className="font-display text-2xl text-[#1f2937] mb-2.5">
                {s.title}
              </h3>
              <p className="text-[#5a6472] font-light leading-relaxed text-[15px]">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ───────────────────────────────────────────────

const Testimonials = () => {
  const reviews = [
    {
      name: 'Heather F.',
      location: 'Madera, CA',
      text: 'My pool has never had a problem since I started using them. Dan and the crew show up every week, the chemistry is always perfect, and I get a photo report I can actually understand.',
      rating: 5,
    },
    {
      name: 'Robert R.',
      location: 'Fresno, CA',
      text: 'Great and professional company. Excellent customer service from the first call. They retrofit my equipment pad with a Pentair automation system and the whole pool runs from my phone now.',
      rating: 5,
    },
    {
      name: 'Zach S.',
      location: 'Clovis, CA',
      text: 'They are the best pool company out there hands down. Switched from a guy who kept skipping weeks, and Purefection has been on the same day, every Tuesday, for over a year. Crystal water nonstop.',
      rating: 5,
    },
  ];

  return (
    <section className="py-28 md:py-36 px-6 bg-[#ececea]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
            Homeowners
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#1f2937] tracking-tight font-light leading-[1.02]">
            Word of mouth, <em className="font-normal text-[#059669]">earned.</em>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-7 text-[#5a6472]">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-[#34d399] fill-[#34d399]" />
              ))}
            </div>
            <span className="text-sm font-medium">
              {BRAND.stats.rating} average · trusted across the Valley & Central Coast
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-[1.5rem] p-8 md:p-9 flex flex-col"
            >
              <Quote size={26} className="text-[#059669]/30 mb-5" />
              <blockquote className="font-display text-xl text-[#1f2937] leading-[1.4] font-light mb-8 flex-1">
                "{r.text}"
              </blockquote>
              <figcaption className="flex items-center justify-between pt-6 border-t border-[#1f2937]/8">
                <div>
                  <div className="font-semibold text-[#1f2937] text-sm">{r.name}</div>
                  <div className="text-[#059669] text-xs mt-0.5">{r.location}</div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} size={12} className="text-[#34d399] fill-[#34d399]" />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── ABOUT / CRAFT ──────────────────────────────────────────────

const About = () => {
  return (
    <section id="about" className="py-28 md:py-36 px-6 bg-[#f5f5f4]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] rounded-[2rem] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1400&auto=format&fit=crop"
            alt={`${BRAND.name} pool service crew in ${BRAND.city}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937]/40 to-transparent" />
        </motion.div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
            The Crew
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[#1f2937] tracking-tight font-light leading-[1.05] mb-7">
            Run by Dan. <br />
            Built on <em className="font-normal text-[#059669]">precision.</em>
          </h2>
          <p className="text-[#3a4555] text-lg font-light leading-relaxed mb-5">
            Dan started {BRAND.name} in {BRAND.since} after years of watching pool guys eyeball chemistry and skip weeks. The whole shop is built around the opposite, every visit measured, every visit documented, every pool treated like it is the only one on the route.
          </p>
          <p className="text-[#3a4555] text-lg font-light leading-relaxed mb-10">
            We run weekly subscription routes from Madera up through Fresno, Clovis, Santa Maria, San Luis Obispo, and the North Santa Barbara coast. Equipment upgrades, automation retrofits, and surface remodels are handled in-house, not subbed out.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-[#1f2937]/10">
            <div>
              <div className="font-display text-4xl text-[#059669] font-normal mb-1">
                {BRAND.stats.years}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#5a6472] font-semibold">
                Years in Service
              </div>
            </div>
            <div>
              <div className="font-display text-4xl text-[#059669] font-normal mb-1">
                {BRAND.stats.pools}+
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#5a6472] font-semibold">
                Pools Serviced
              </div>
            </div>
            <div>
              <div className="font-display text-4xl text-[#059669] font-normal mb-1">
                {BRAND.stats.weekly}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#5a6472] font-semibold">
                Weekly Stops
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FAQ ────────────────────────────────────────────────────────

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-[#1f2937]/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-7 flex items-center justify-between text-left gap-6"
        aria-expanded={isOpen}
      >
        <span className="font-display text-xl md:text-2xl text-[#1f2937] leading-snug">
          {question}
        </span>
        <ChevronDown
          size={22}
          className={`text-[#059669] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[#3a4555] font-light leading-relaxed pb-7 text-[17px] max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: 'What does weekly pool service cost?',
      answer:
        'Most weekly subscriptions land between $140 and $230 per month depending on pool size, equipment, and whether you want chemicals included. Dan quotes a flat monthly rate after a free walk-through, and there are no surprise charges or annual contracts.',
    },
    {
      question: 'Is this an actual subscription? Can I cancel?',
      answer:
        "Yes, it is a true monthly subscription. No contracts, no cancellation fees. Pause for the off-season, cancel any time, or scale back to bi-weekly. Most clients stay because the chemistry is right, not because they are locked in.",
    },
    {
      question: 'Do I need to be home for service?',
      answer:
        "Nope. Most visits happen while you are at work. You get a photo report right after we leave so you know exactly what was done, what your chemistry numbers were, and the condition of the equipment.",
    },
    {
      question: 'What does weekly service actually include?',
      answer:
        'Full chemistry panel, brushing walls and steps, vacuuming, skimmer and pump baskets emptied, filter pressure check, salt cell rinse if applicable, equipment inspection, and chemicals in the monthly rate. No add-on fees for routine work.',
    },
    {
      question: 'Do you handle pool and spa automation?',
      answer:
        'Yes. We retrofit Pentair IntelliCenter, Hayward OmniLogic, and Jandy iAquaLink systems so you can run pumps, lights, heaters, and salt cells from your phone. Most installs take a single day on the equipment pad.',
    },
    {
      question: 'Do you do equipment upgrades and surface remodels?',
      answer:
        'Yes. Variable-speed pump swaps, filter and heater replacements, salt cell installs, waterline tile, coping, and full plaster restarts are all handled in-house. Subscription clients get priority scheduling.',
    },
  ];

  return (
    <section id="faq" className="py-28 md:py-36 px-6 bg-[#ececea]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
            Common Questions
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#1f2937] tracking-tight font-light leading-[1.02]">
            What people ask <em className="font-normal text-[#059669]">before&nbsp;they&nbsp;sign&nbsp;up.</em>
          </h2>
        </div>
        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICE AREA ───────────────────────────────────────────────

const ServiceArea = () => {
  const areas = [
    'Madera',
    'Fresno',
    'Clovis',
    'Chowchilla',
    'Kerman',
    'Sanger',
    'Santa Maria',
    'San Luis Obispo',
    'Pismo Beach',
    'Arroyo Grande',
    'Nipomo',
    'Orcutt',
  ];

  return (
    <section className="py-20 px-6 bg-[#1f2937]">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a7f3d0] mb-6">
          Servicing Across {BRAND.region}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {areas.map((area, i) => (
            <span
              key={i}
              className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80 font-light"
            >
              <MapPin size={12} className="inline mr-1.5 text-[#6ee7b7]" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT / QUOTE ────────────────────────────────────────────

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: '',
    poolSize: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Quote Request - ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', project: '', poolSize: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 px-6 bg-[#f5f5f4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#059669] mb-5">
              Get a Free Quote
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-[#1f2937] tracking-tight font-light leading-[1.02] mb-7">
              Let's get it <em className="font-normal text-[#059669]">pure.</em>
            </h2>
            <p className="text-[#3a4555] text-lg font-light leading-relaxed mb-10">
              Tell Dan a bit about your pool. We'll reach out within one business day to schedule a free walk-through and a flat monthly subscription quote.
            </p>

            <div className="space-y-5">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#059669]/10 flex items-center justify-center group-hover:bg-[#059669] transition-colors">
                  <Phone size={18} className="text-[#059669] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#5a6472] font-semibold">
                    Call the crew
                  </div>
                  <div className="text-[#1f2937] font-semibold">{BRAND.phone}</div>
                </div>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#059669]/10 flex items-center justify-center group-hover:bg-[#059669] transition-colors">
                  <Mail size={18} className="text-[#059669] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#5a6472] font-semibold">
                    Email the crew
                  </div>
                  <div className="text-[#1f2937] font-semibold">{BRAND.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#059669]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#059669]" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#5a6472] font-semibold">
                    Office address
                  </div>
                  <div className="text-[#1f2937] font-medium text-sm">{BRAND.address}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_30px_80px_-30px_rgba(26,23,20,0.15)]">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16"
                >
                  <CheckCircle2 size={56} className="text-[#059669] mx-auto mb-6" />
                  <h4 className="font-display text-3xl text-[#1f2937] mb-3">
                    Quote request received.
                  </h4>
                  <p className="text-[#5a6472] font-light">
                    We'll be in touch within one business day. If it's urgent, call the crew at {BRAND.phone}.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field
                      label="Full Name"
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(v) => setFormData({ ...formData, name: v })}
                      placeholder="Maria Hernandez"
                    />
                    <Field
                      label="Phone"
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(v) => setFormData({ ...formData, phone: v })}
                      placeholder="(559) 555-0000"
                    />
                  </div>
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(v) => setFormData({ ...formData, email: v })}
                    placeholder="maria@email.com"
                  />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <SelectField
                      label="Service Type"
                      id="project"
                      value={formData.project}
                      onChange={(v) => setFormData({ ...formData, project: v })}
                      options={[
                        'Weekly subscription service',
                        'Equipment upgrade or repair',
                        'Pool / spa automation',
                        'Surface or tile remodel',
                        'One-time service call',
                        'Not sure yet',
                      ]}
                    />
                    <SelectField
                      label="Pool Size"
                      id="poolSize"
                      value={formData.poolSize}
                      onChange={(v) => setFormData({ ...formData, poolSize: v })}
                      options={[
                        'Spa only',
                        'Under 15,000 gallons',
                        '15,000 to 25,000 gallons',
                        '25,000+ gallons',
                        'Not sure',
                      ]}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-[10px] text-[#5a6472] uppercase tracking-[0.22em] font-semibold mb-2 block"
                    >
                      Tell us about your pool
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Pool size, current state, equipment brand, and anything else that would help us quote."
                      className="w-full bg-[#f5f5f4] border border-transparent focus:border-[#059669] rounded-xl px-5 py-4 text-[#1f2937] placeholder:text-[#5a6472]/60 focus:outline-none transition-colors resize-none font-light"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-4 bg-[#059669] text-[#f5f5f4] rounded-xl font-semibold text-sm uppercase tracking-[0.2em] hover:bg-[#064e3b] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {status === 'sending' ? (
                      'Sending…'
                    ) : (
                      <>
                        Get My Free Quote <ChevronRight size={16} />
                      </>
                    )}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-600 text-sm text-center">
                      Something went wrong. Please call us at {BRAND.phone}.
                    </p>
                  )}
                  <p className="text-[#5a6472]/70 text-xs text-center font-light">
                    One business day response · No spam, ever
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FIELD HELPERS ──────────────────────────────────────────────

const Field = ({
  label,
  id,
  type,
  required,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  id: string;
  type: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) => (
  <div>
    <label
      htmlFor={id}
      className="text-[10px] text-[#5a6472] uppercase tracking-[0.22em] font-semibold mb-2 block"
    >
      {label} {required && '*'}
    </label>
    <input
      id={id}
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-[#f5f5f4] border border-transparent focus:border-[#059669] rounded-xl px-5 py-3.5 text-[#1f2937] placeholder:text-[#5a6472]/60 focus:outline-none transition-colors font-light"
    />
  </div>
);

const SelectField = ({
  label,
  id,
  value,
  onChange,
  options,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) => (
  <div>
    <label
      htmlFor={id}
      className="text-[10px] text-[#5a6472] uppercase tracking-[0.22em] font-semibold mb-2 block"
    >
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-[#f5f5f4] border border-transparent focus:border-[#059669] rounded-xl px-5 py-3.5 text-[#1f2937] focus:outline-none transition-colors font-light appearance-none"
    >
      <option value="">Select…</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);

// ─── FOOTER ─────────────────────────────────────────────────────

const Footer = () => (
  <footer className="bg-[#1f2937] text-white pt-24 pb-10 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-14 mb-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-[#059669] flex items-center justify-center">
              <Waves size={18} className="text-[#f5f5f4]" />
            </div>
            <span className="font-display text-2xl">{BRAND.name}</span>
          </div>
          <h4 className="font-display text-3xl md:text-4xl font-light leading-[1.1] mb-8 max-w-md">
            The Valley's most precise <em className="font-normal text-[#6ee7b7]">pool service crew.</em>
          </h4>
          <div className="flex gap-3">
            <a
              href={BRAND.social.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#059669] hover:border-[#059669] transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href={BRAND.social.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#059669] hover:border-[#059669] transition-all"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#a7f3d0] mb-6">
            Crew
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li>
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white transition-colors">
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-white transition-colors">
                {BRAND.email}
              </a>
            </li>
            <li>{BRAND.address}</li>
            <li>{BRAND.hours}</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#a7f3d0] mb-6">
            Explore
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#process" className="hover:text-white transition-colors">Process</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Get a Quote</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#a7f3d0] mb-6">
            Credentials
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li>{BRAND.license}</li>
            <li>Pentair Authorized</li>
            <li>Hayward Service Pro</li>
            <li>Jandy Trained Technicians</li>
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-5 text-white/50 text-xs font-light">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <p>Built with care in {BRAND.city}, {BRAND.region}.</p>
      </div>
    </div>
  </footer>
);

// ─── FLOATING CTA ───────────────────────────────────────────────

const FloatingCTA = () => (
  <motion.a
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.2 }}
    href={`tel:${BRAND.phoneRaw}`}
    className="fixed bottom-6 right-6 z-40 w-14 h-14 md:hidden bg-[#059669] text-white rounded-full shadow-[0_15px_40px_-10px_rgba(14,116,144,0.6)] flex items-center justify-center hover:bg-[#064e3b] active:scale-95 transition-all"
    aria-label={`Call ${BRAND.name}`}
  >
    <Phone size={22} />
  </motion.a>
);

// ─── APP ────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Gallery />
        <Process />
        <Services />
        <Testimonials />
        <About />
        <FAQ />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
