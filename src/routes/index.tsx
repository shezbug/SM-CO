import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import aboutImg from "@/assets/about.jpg";
import founderImg from "@/assets/founder.jpg";
import logoAsset from "@/assets/logo.png.asset.json";
import heroVideoAsset from "@/assets/hero-video.mp4.asset.json";

const LOGO_URL = logoAsset.url;
const HERO_VIDEO_URL = heroVideoAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Mahalakshmi & Co., — Offset Printers Since 1990" },
      { name: "description", content: "Sri Mahalakshmi & Co., is a heritage offset printing house in Chennai crafting commercial, educational, corporate and book printing with premium finishes since 1990." },
      { property: "og:title", content: "Sri Mahalakshmi & Co., — Offset Printers Since 1990" },
      { property: "og:description", content: "Heritage offset printing house in Chennai crafting premium print since 1990." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Founder />
      <Services />
      <Heritage />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["Home", "#top"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[color:var(--cream)]/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={LOGO_URL} alt="Sri Mahalakshmi & Co. logo" className="h-9 md:h-10 w-auto transition-transform group-hover:scale-105" />
        </a>
        <nav className="hidden md:flex items-center gap-9 text-sm">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="relative text-foreground font-semibold text-[15px] tracking-wide hover:text-primary transition-colors after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-block text-xs uppercase tracking-[0.2em] border-2 border-primary text-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-colors font-bold"
        >
          Request Quote
        </a>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-primary"
        >
          <span className={`block h-[2px] w-6 bg-current transition-transform duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block h-[2px] w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-6 bg-current transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[color:var(--cream)]/95 backdrop-blur-md border-b border-border/60"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map(([l, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="text-xl font-semibold text-foreground hover:text-primary transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[color:var(--cream-deep)]"
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--cream)]/70 via-[color:var(--cream)]/50 to-[color:var(--cream)]" />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="text-xs md:text-sm uppercase tracking-[0.4em] text-primary mb-8 font-bold"
        >
          Est. 1990 · Heritage Offset Printers · Chennai
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative"
        >
          <img
            src={LOGO_URL}
            alt="Sri Mahalakshmi & Co., Offset Printers"
            className="w-full max-w-[1200px] mx-auto float-y drop-shadow-[0_25px_50px_oklch(0.48_0.20_27/0.18)]"
          />
          {/* CMYK dots */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-6 flex items-center justify-center gap-3"
            aria-hidden
          >
            {[
              { c: "#00AEEF", label: "C" },
              { c: "#EC008C", label: "M" },
              { c: "#FFF200", label: "Y" },
              { c: "#1A1A1A", label: "K" },
            ].map((d, i) => (
              <motion.span
                key={d.label}
                className="inline-block h-3.5 w-3.5 md:h-4 md:w-4 rounded-full ring-1 ring-black/10 shadow-sm"
                style={{ backgroundColor: d.c }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
              />
            ))}
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-2 md:mt-4 text-sm md:text-base text-foreground/70 max-w-lg mx-auto font-medium"
        >
          Three decades of pressing ideas onto paper - one crisp impression at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <a href="#services" className="text-xs uppercase tracking-[0.2em] bg-primary text-primary-foreground px-6 py-3 hover:bg-[color:var(--ink-red-deep)] transition-colors font-semibold">Our Services</a>
          <a href="#contact" className="text-xs uppercase tracking-[0.2em] border border-primary text-primary px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-colors font-semibold">Get in touch</a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-0 right-0 flex justify-center px-8 text-[11px] uppercase tracking-[0.35em] text-primary/70 z-10 font-bold"
      >
        <span className="animate-pulse">Scroll ↓</span>
      </motion.div>
    </section>
  );
}

/* ---------- REVEAL HELPER ---------- */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="relative py-32 md:py-44 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 relative">
          <Reveal>
            <div className="relative overflow-hidden">
              <img
                src={aboutImg}
                alt="Sri Mahalakshmi & Co. offset press in motion"
                loading="lazy"
                width={1280}
                height={1024}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="absolute -bottom-8 -right-4 md:-right-10 bg-primary text-primary-foreground px-6 py-5 shadow-xl">
              <div className="font-display text-5xl font-black leading-none">34<span className="text-xl align-top">+</span></div>
              <div className="text-[10px] uppercase tracking-[0.25em] mt-2 opacity-80">Years in print</div>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-10">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.35em] text-primary mb-6">— About the press</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] mb-8">
              A house built on <span className="italic text-primary">ink,</span> paper, and patience.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-foreground/75 leading-relaxed mb-6 max-w-xl">
              Founded in the 1960s by Krishnamoorthy, Sri Mahalakshmi & Co. began as a small printing
              press built on faith, honesty, and hard work. Through decades of steady dedication, it earned
              the trust of schools and institutions across Chennai and Delhi.
            </p>
            <p className="text-base text-foreground/60 leading-relaxed max-w-xl">
              Today, the third generation continues its legacy with the same enduring values of service and
              reliability for future generations.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            {[
              ["12M+", "Sheets / yr"],
              ["1,200+", "Clients"],
              ["48hr", "Avg turnaround"],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={0.3 + i * 0.1}>
                <div className="border-t border-foreground/20 pt-4">
                  <div className="font-display text-3xl font-bold text-primary">{k}</div>
                  <div className="text-xs uppercase tracking-wider text-foreground/50 mt-1">{v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
const CORE_SERVICES = [
  {
    n: "01",
    t: "Commercial Printing",
    d: "High-volume catalogues, brochures, packaging and marketing collateral with offset precision.",
  },
  {
    n: "02",
    t: "Educational Printing",
    d: "Textbooks, workbooks, exam papers and learning material - printed quickly, bound to last.",
  },
  {
    n: "03",
    t: "Corporate Printing",
    d: "Annual reports, stationery, presentation folders and brand kits with finish-grade detail.",
  },
  {
    n: "04",
    t: "Book Printing",
    d: "Trade books, monographs and limited editions - perfect-bound, sewn or case-bound.",
  },
];

const ADDONS: { group: string; items: string[] }[] = [
  { group: "Lamination", items: ["Gloss Lamination", "Matte Lamination", "Velvet Lamination", "Soft-Touch Lamination", "Anti-Scratch Lamination"] },
  { group: "Coating", items: ["UV Coating", "Spot UV", "AQ (Aqueous) Coating", "Gloss Coating", "Matte Coating"] },
  { group: "Premium Finishes", items: ["Foil Stamping (Gold, Silver, Rose Gold)", "Embossing", "Debossing", "Texture Finishing", "Raised UV"] },
  { group: "Binding Options", items: ["Perfect Binding", "Saddle Stitching", "Spiral Binding", "Wiro Binding", "Hard Case Binding", "Section Sewing"] },
  { group: "Special Printing Effects", items: ["Metallic Printing", "Pantone Color Printing", "Fluorescent Ink Printing", "Textured Printing", "Die-Cut Printing"] },
  { group: "Specialty Printing", items: ["Multi-Color Offset Printing", "Pantone Matching", "Large Volume Printing", "Custom Size Printing", "Eco-Friendly Printing", "Security Printing", "Variable Data Printing"] },
];

/* ---------- FOUNDER ---------- */
function Founder() {
  return (
    <section
      id="founder"
      className="relative w-full bg-[color:var(--ink-red-deep)] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 overflow-hidden"
    >
      {/* Background decorative wordmark */}
      <div
        aria-hidden
        className="absolute -top-6 sm:-top-10 -right-6 sm:-right-10 text-[28vw] sm:text-[22vw] font-black text-white/[0.04] pointer-events-none select-none uppercase leading-none tracking-tighter"
      >
        Legacy
      </div>

      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <div className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-white/70 mb-8 font-bold">
            — The founder · A heritage feature
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/15 shadow-2xl overflow-hidden relative group bg-[color:var(--ink-red-deep)]">
          {/* Content (left on desktop, below image on mobile) */}
          <Reveal className="lg:col-span-7 order-2 lg:order-1" delay={0.15}>
            <div className="bg-primary p-7 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center h-full relative">
              <div className="mb-8 sm:mb-10">
                <svg
                  className="w-9 h-9 sm:w-12 sm:h-12 text-white opacity-40"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C8.56928 16 9.017 15.5523 9.017 15V9C9.017 8.44772 8.56928 8 8.017 8H4.017C3.46472 8 3.017 8.44772 3.017 9V11C3.017 11.5523 2.56928 12 2.017 12H1.017V5H11.017V15C11.017 18.3137 8.33071 21 5.017 21H3.017Z" />
                </svg>
                <blockquote className="mt-5 sm:mt-6 font-display italic text-white text-xl sm:text-2xl md:text-3xl lg:text-[2.6rem] leading-[1.2]">
                  I've learned one thing in this life — never stop{" "}
                  <span className="not-italic font-black text-[color:var(--ink-black)]">dreaming</span>,
                  and never stop trusting in God. Just put your head down and start working.
                  Everything else will fall into place. And one day, you'll look up and realize
                  that all of this — this is exactly what you once{" "}
                  <span className="not-italic font-black text-[color:var(--ink-black)]">dreamed of</span>.
                </blockquote>
              </div>

              <div className="space-y-6 sm:space-y-8">
                <div className="h-px w-20 sm:w-24 bg-white/40" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <p className="text-white/85 leading-relaxed font-light text-sm sm:text-base">
                    Sridharan joined the press at thirteen, learning every craft of the trade
                    directly from his father through experience and perseverance.
                  </p>
                  <p className="text-white/85 leading-relaxed font-light text-sm sm:text-base">
                    Taking over in 1990, he expanded its reach while staying guided by humility,
                    faith, and unwavering commitment to family and customers.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-6 sm:pt-8 border-t border-white/20">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-black text-white">34+</p>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/60 mt-1">Years at the helm</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-black text-white">3</p>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/60 mt-1">Generations of craft</p>
                  </div>
                  <a
                    href="#contact"
                    className="ml-auto group/cta flex items-center gap-3"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white group-hover/cta:text-[color:var(--ink-black)] transition-colors">
                      Visit the press
                    </span>
                    <span className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center group-hover/cta:border-[color:var(--ink-black)] group-hover/cta:bg-[color:var(--ink-black)] transition-all">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Portrait (right on desktop, top on mobile) */}
          <Reveal className="lg:col-span-5 order-1 lg:order-2" delay={0.1}>
            <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[750px] h-full overflow-hidden bg-black">
              <img
                src={founderImg}
                alt="Sridharan Krishnamoorthy, proprietor of Sri Mahalakshmi & Co."
                loading="lazy"
                width={1024}
                height={1280}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-in-out scale-105 group-hover:scale-100 opacity-90"
              />

              {/* CMYK bar */}
              <div aria-hidden className="absolute bottom-10 sm:bottom-12 left-0 w-24 h-1.5 flex z-20">
                <div className="flex-1 bg-[#00AEEF]" />
                <div className="flex-1 bg-[#EC008C]" />
                <div className="flex-1 bg-[#FFF200]" />
                <div className="flex-1 bg-[#1A1A1A]" />
              </div>

              {/* Name badge */}
              <div className="absolute bottom-10 sm:bottom-12 right-0 bg-white py-4 px-6 sm:py-6 sm:px-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-700 z-20 max-w-[88%] shadow-lg">
                <h3 className="text-[color:var(--ink-black)] text-base sm:text-xl md:text-2xl font-black tracking-tight font-display leading-tight">
                  Sridharan Krishnamoorthy
                </h3>
                <p className="text-[color:var(--ink-black)]/60 text-[10px] sm:text-xs uppercase tracking-[0.3em] mt-1 font-semibold">
                  Proprietor · Since 1990
                </p>
              </div>
            </div>
          </Reveal>

          {/* Corner ornament */}
          <div aria-hidden className="absolute top-0 left-0 w-32 h-32 pointer-events-none">
            <div className="absolute top-6 left-6 w-px h-16 bg-white/25" />
            <div className="absolute top-6 left-6 h-px w-16 bg-white/25" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-36 md:py-52 bg-[color:var(--cream-deep)]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-sm uppercase tracking-[0.4em] text-primary mb-6 font-bold">— What we press</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl sm:text-6xl md:text-8xl font-black leading-[0.95] max-w-4xl mb-10">
            Services, in <span className="italic text-primary">four</span> chapters.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-lg md:text-2xl text-foreground/80 max-w-3xl mb-20 leading-snug font-semibold">
            <span className="bg-[linear-gradient(120deg,oklch(0.48_0.20_27/0.18),oklch(0.48_0.20_27/0.18))] bg-no-repeat bg-[length:100%_45%] bg-[position:0_85%] px-1 -mx-1">
              From a single press to a full finishing room — every service we offer is built to make your print look,
              feel, and last <span className="italic text-primary font-bold">remarkable.</span>
            </span>
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-px bg-foreground/15 border border-foreground/15">
          {CORE_SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="group bg-[color:var(--cream-deep)] hover:bg-primary hover:text-primary-foreground transition-colors duration-500 p-10 md:p-14 h-full cursor-default"
              >
                <div className="flex items-baseline justify-between mb-8 opacity-70">
                  <span className="text-xs tracking-[0.3em] uppercase">Chapter</span>
                  <span className="font-display text-5xl font-black">{s.n}</span>
                </div>
                <h3 className="font-display text-3xl md:text-5xl font-black mb-5 leading-tight">
                  <span className="bg-[linear-gradient(120deg,oklch(0.48_0.20_27/0.18),oklch(0.48_0.20_27/0.18))] bg-no-repeat bg-[length:100%_38%] bg-[position:0_85%] group-hover:bg-[color:var(--primary-foreground)]/20 px-1 -mx-1 transition-colors">{s.t}</span>
                </h3>
                <p className="text-base md:text-lg leading-relaxed font-semibold opacity-90 max-w-sm">{s.d}</p>
                <div className="mt-10 text-xs uppercase tracking-[0.25em] flex items-center gap-3 opacity-70 group-hover:opacity-100">
                  <span>Explore</span>
                  <span className="h-px w-10 bg-current transition-all duration-500 group-hover:w-20" />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* Additional services */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <div className="mb-14 md:mb-16">
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-primary" />
                <span className="text-[11px] md:text-xs uppercase tracking-[0.4em] text-primary font-bold">The finishing room</span>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] max-w-3xl">
                Beyond the press, <br className="hidden sm:block" />
                <span className="italic text-primary">where paper becomes</span>{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">a keepsake.</span>
                  <span className="absolute inset-x-0 bottom-1 h-3 md:h-4 bg-primary/20 -z-0" />
                </span>
              </h3>
              <p className="mt-6 text-base md:text-xl text-foreground/75 max-w-2xl font-medium leading-relaxed">
                Hand-tuned machines. A sharper eye. Every project leaves our floor with a finish you can feel -&nbsp;pick, pair, and press.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {ADDONS.map((g, gi) => (
              <Reveal key={g.group} delay={gi * 0.05}>
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-8 bg-primary" />
                    <h4 className="font-display text-xl font-bold tracking-tight">
                      <span className="bg-[linear-gradient(120deg,oklch(0.48_0.20_27/0.18),oklch(0.48_0.20_27/0.18))] bg-no-repeat bg-[length:100%_38%] bg-[position:0_85%] px-1 -mx-1">{g.group}</span>
                    </h4>
                  </div>
                  <ul className="space-y-2.5 text-base text-foreground/85 font-medium">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 group">
                        <span className="text-primary mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0 transition-all group-hover:w-4" />
                        <span className="group-hover:text-primary transition-colors">{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- HERITAGE / SINCE 1990 ---------- */
function Heritage() {
  return (
    <section id="heritage" className="relative py-40 md:py-56 overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute inset-x-0 top-0 overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track text-[18vw] md:text-[14vw] font-display font-black leading-none opacity-[0.07]">
          <span className="pr-12">SINCE 1990 · SINCE 1990 · SINCE 1990 ·&nbsp;</span>
          <span className="pr-12">SINCE 1990 · SINCE 1990 · SINCE 1990 ·&nbsp;</span>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] mb-10 opacity-80">— A heritage chapter</div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex justify-center w-full">
            <span className="font-display font-black leading-none tracking-tighter text-center block text-[40vw] sm:text-[32vw] md:text-[22vw]">
              1990
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-10 md:mt-12 text-base sm:text-lg md:text-2xl font-display italic max-w-2xl mx-auto leading-snug px-2">
            "Taking over the business in 1990, Sridharan expanded its reach while preserving the family's values,
            guiding its legacy into a third generation through faith and dedication for all."
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 text-xs uppercase tracking-[0.35em] opacity-80">
            — The Sri Mahalakshmi & Co. founders
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {[
            ["1960", "First press installed"],
            ["1990", "Sridharan becomes proprietor"],
            ["2003", "Bindery & finishing wing"],
            ["2014", "Digital + offset hybrid"],
          ].map(([y, t], i) => (
            <Reveal key={y} delay={0.4 + i * 0.08}>
              <div className="border-t border-primary-foreground/30 pt-4">
                <div className="font-display text-2xl font-bold">{y}</div>
                <div className="text-xs uppercase tracking-wider mt-2 opacity-80">{t}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
const TESTIMONIALS = [
  { q: "Sri Mahalakshmi printed our 320-page monograph with such care, the colour proofs felt like fine art prints.", n: "Aanya Mehta", r: "Publisher, Northwind Books" },
  { q: "Their finishing room is unmatched. The foil stamping on our packaging made the whole launch feel premium.", n: "Daniel Ortiz", r: "Creative Director, Maison Cru" },
  { q: "We've trusted them with five years of annual reports. Never late. Never off-colour. Never a fuss.", n: "Priya Raman", r: "Head of Comms, Helio Group" },
  { q: "The textbook quality is exceptional — students love them and they survive an entire school year of abuse.", n: "Mr. K. Sundaram", r: "Principal, Crescent Academy" },
  { q: "From soft-touch lamination to spot UV, every detail came out exactly how we drew it. A true craft house.", n: "Lara Bishop", r: "Founder, Studio Bishop" },
];

function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section id="testimonials" className="relative py-32 md:py-44 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.35em] text-primary mb-6">— Stories from the bindery</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] max-w-3xl">
            What our clients <span className="italic text-primary">say.</span>
          </h2>
        </Reveal>
      </div>

      <div
        className="relative"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex gap-8 marquee-track w-max">
          {row.map((t, i) => (
            <article
              key={i}
              className="w-[85vw] sm:w-[480px] shrink-0 bg-card border border-border p-10 relative hover:border-primary transition-colors duration-500"
            >
              <div className="font-display text-7xl text-primary leading-none absolute -top-2 left-6 select-none">"</div>
              <p className="font-display text-xl md:text-2xl leading-snug text-foreground/90 mt-6 mb-8 italic">
                {t.q}
              </p>
              <div className="border-t border-border pt-5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm">{t.n}</div>
                  <div className="text-xs uppercase tracking-wider text-foreground/55 mt-1">{t.r}</div>
                </div>
                <div className="text-primary text-xs tracking-[0.3em] uppercase">★★★★★</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-44 px-6 bg-[color:var(--cream-deep)]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.35em] text-primary mb-6">— Get in touch</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl sm:text-6xl md:text-[9vw] font-black leading-[0.9] mb-12 md:mb-16">
            Let's print <br />
            <span className="italic text-primary">something good.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 border-t border-foreground/20 pt-14">
          {[
            {
              h: "Visit the press",
              a: ["12 Jubilee Rd", "West Mambalam", "Chennai — 600 033"],
            },
            {
              h: "Write to us",
              a: ["smlcpress@gmail.com"],
            },
            {
              h: "Call the floor",
              a: ["+91 94441 58817", "+91 70106 17123"],
            },
          ].map((c, i) => (
            <Reveal key={c.h} delay={i * 0.15}>
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-primary mb-5">{c.h}</div>
                <div className="space-y-1.5 font-display text-xl md:text-2xl leading-snug font-semibold">
                  {c.a.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <a
            href="mailto:smlcpress@gmail.com"
            className="mt-20 inline-flex items-center gap-5 group"
          >
            <span className="font-display italic text-3xl md:text-5xl text-primary group-hover:tracking-wide transition-all duration-500">
              Start a project →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 text-xs uppercase tracking-[0.25em] text-foreground/60">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} Sri Mahalakshmi & Co.,</span>
        <span>Established 1990</span>
        <span>Crafted with ink & care</span>
      </div>
    </footer>
  );
}
