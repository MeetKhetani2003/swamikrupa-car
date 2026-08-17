import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const config = {
  brand: "SWAMI KRUPA CAR RENTAL SERVICES",
  location: "Chiplun, Maharashtra, India",
  logoSrc: "/logo.png",
  whatsappNumber: "",
  selfDriveEnabled: true,
};

const images = {
  hero:
    "https://images.pexels.com/photos/19357452/pexels-photo-19357452.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200",
  road:
    "https://images.pexels.com/photos/30317431/pexels-photo-30317431.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200",
  konkan:
    "https://images.pexels.com/photos/31881091/pexels-photo-31881091.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200",
  final:
    "https://images.pexels.com/photos/20435120/pexels-photo-20435120.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200",
  serviceOne:
    "https://images.pexels.com/photos/37045018/pexels-photo-37045018.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  serviceTwo:
    "https://images.pexels.com/photos/38715204/pexels-photo-38715204.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
};

const fleet = [
  {
    id: "premium-sedan",
    name: "Premium Sedan",
    type: "Sedan",
    seats: "5 Seats",
    transmission: "Automatic / Manual",
    fuel: "Petrol / Diesel",
    image:
      "https://images.pexels.com/photos/12122221/pexels-photo-12122221.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=780&w=1200",
    features: ["Comfort cabin", "Luggage space", "City and outstation ready", "Editable fleet item"],
  },
  {
    id: "family-suv",
    name: "Family SUV",
    type: "SUV",
    seats: "6-7 Seats",
    transmission: "Manual / Automatic",
    fuel: "Diesel / Petrol",
    image:
      "https://images.pexels.com/photos/38715067/pexels-photo-38715067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=780&w=1200",
    features: ["Family comfort", "Higher seating", "Long distance friendly", "Editable fleet item"],
  },
  {
    id: "comfort-hatchback",
    name: "Comfort Hatchback",
    type: "Hatchback",
    seats: "5 Seats",
    transmission: "Manual",
    fuel: "Petrol / CNG",
    image:
      "https://images.pexels.com/photos/14696345/pexels-photo-14696345.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=780&w=1200",
    features: ["Easy city travel", "Efficient trips", "Compact comfort", "Editable fleet item"],
  },
  {
    id: "executive-car",
    name: "Executive Car",
    type: "Executive",
    seats: "5 Seats",
    transmission: "Automatic",
    fuel: "Petrol / Diesel",
    image:
      "https://images.pexels.com/photos/11194747/pexels-photo-11194747.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=780&w=1200",
    features: ["Business travel", "Quiet ride", "Premium presence", "Editable fleet item"],
  },
];

const services = [
  ["Local Car Rental", "Easy transportation around Chiplun and nearby areas."],
  ["Outstation Rental", "Comfortable vehicles for longer journeys."],
  ["Family Travel", "Spacious cars for family trips and vacations."],
  ["Business Travel", "Professional transportation for work and business requirements."],
  ["Self Drive", "Flexible rental options for customers who prefer to drive themselves."],
].filter(([title]) => title !== "Self Drive" || config.selfDriveEnabled);

const nav = ["Home", "About", "Our Cars", "Services", "How It Works", "Contact"];
const pageMap: Record<string, string> = {
  Home: "home",
  About: "about",
  "Our Cars": "cars",
  Services: "services",
  "How It Works": "how-it-works",
  Contact: "contact",
};

function go(page: string) {
  window.location.hash = page;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function useHashPage() {
  const [page, setPage] = useState(() => window.location.hash.replace("#", "") || "home");
  useEffect(() => {
    const onHash = () => setPage(window.location.hash.replace("#", "") || "home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return page;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  const [ok, setOk] = useState(true);
  return (
    <button onClick={() => go("home")} className="flex items-center gap-3 text-left" aria-label="Go home">
      {ok ? (
        <img src={config.logoSrc} onError={() => setOk(false)} alt="Swami Krupa Car Rental logo" className="h-16 md:h-24 w-auto object-contain" />
      ) : (
        <>
          <span className={`grid h-11 w-11 place-items-center border text-sm font-semibold ${dark ? "border-navy/20 text-navy" : "border-white/25 text-white"}`}>SK</span>
          <span className="hidden leading-none sm:block">
            <span className={`block text-[12px] font-semibold tracking-[0.28em] ${dark ? "text-navy" : "text-white"}`}>SWAMI KRUPA</span>
            <span className={`mt-1 block text-[10px] tracking-[0.22em] ${dark ? "text-slate-500" : "text-white/70"}`}>CAR RENTAL SERVICES</span>
          </span>
        </>
      )}
    </button>
  );
}

function Header({ page }: { page: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const solid = true; // Always solid for visibility
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "border-b border-navy/10 bg-offwhite/95 py-3 text-navy shadow-sm backdrop-blur" : "py-6 text-white"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo dark={solid} />
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <button key={item} onClick={() => go(pageMap[item])} className={`text-xs font-medium uppercase tracking-[0.2em] transition ${solid ? "text-navy/70 hover:text-navy" : "text-white/75 hover:text-white"}`}>
              {item}
            </button>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={() => go("booking")} className={`group border px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition ${solid ? "border-navy bg-navy text-white hover:bg-blue" : "border-white/60 text-white hover:border-gold hover:text-gold"}`}>Book a Car <span className="inline-block transition group-hover:translate-x-1">-&gt;</span></button>
        </div>
        <button onClick={() => setOpen((v) => !v)} className={`grid h-11 w-11 place-items-center border lg:hidden ${solid ? "border-navy/20" : "border-white/30"}`} aria-label="Open menu">
          <span className="space-y-1.5"><i className={`block h-px w-5 ${solid ? "bg-navy" : "bg-white"}`} /><i className={`block h-px w-5 ${solid ? "bg-navy" : "bg-white"}`} /></span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden bg-offwhite text-navy lg:hidden">
            <div className="space-y-1 px-5 py-5">
              {nav.map((item) => <button key={item} onClick={() => { setOpen(false); go(pageMap[item]); }} className="block w-full border-b border-navy/10 py-4 text-left text-sm uppercase tracking-[0.18em]">{item}</button>)}
              <button onClick={() => { setOpen(false); go("booking"); }} className="mt-4 w-full bg-navy px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">Book a Car</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Button({ children, variant = "dark", onClick }: { children: React.ReactNode; variant?: "dark" | "light" | "line"; onClick?: () => void }) {
  const cls = variant === "light" ? "border-white bg-white text-navy hover:bg-gold" : variant === "line" ? "border-current bg-transparent text-current hover:border-gold hover:text-gold" : "border-navy bg-navy text-white hover:bg-blue";
  return <button onClick={onClick} className={`group inline-flex items-center justify-center border px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] transition ${cls}`}>{children}<span className="ml-3 inline-block transition-transform group-hover:translate-x-1">-&gt;</span></button>;
}

function BookingStrip() {
  return (
    <Reveal className="relative z-20 mx-auto -mt-20 max-w-6xl px-5">
      <div className="border border-navy/10 bg-offwhite p-5 shadow-2xl shadow-navy/10 md:p-7">
        <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <h2 className="font-serif text-2xl text-navy md:text-3xl">Find Your Perfect Ride</h2>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Enquiry based availability</p>
        </div>
        <div className="grid gap-3 md:grid-cols-5">
          {["Pickup Location", "Pickup Date", "Return Date", "Car Type"].map((field) => <input key={field} type={field.includes("Date") ? "date" : "text"} placeholder={field} className="min-h-14 border border-navy/10 bg-white px-4 text-sm outline-none transition focus:border-blue" />)}
          <Button onClick={() => go("booking")}>Check Availability</Button>
        </div>
      </div>
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy text-white">
      <motion.img src={images.hero} alt="Premium car driving on a scenic road" className="absolute inset-0 h-full w-full object-cover" initial={{ scale: 1.04 }} animate={{ scale: 1.12 }} transition={{ duration: 18, ease: "linear", repeat: Infinity, repeatType: "reverse" }} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,16,35,.88),rgba(4,16,35,.58),rgba(4,16,35,.22))]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-navy/90 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 lg:px-8">
        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }} className="max-w-3xl">
          <motion.p variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-gold">{config.brand}</motion.p>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0 } }} className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">Your Journey.<br />Your Car.<br />Your Freedom.</motion.h1>
          <motion.p variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }} className="mt-8 max-w-2xl text-lg leading-8 text-white/78">Reliable and comfortable car rental services in Chiplun for local travel, family trips, business journeys and outstation travel.</motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-10 flex flex-col gap-3 sm:flex-row"><Button variant="light" onClick={() => go("booking")}>Book a Car</Button><Button variant="line" onClick={() => go("cars")}>Explore Cars</Button></motion.div>
        </motion.div>
      </div>
      <div className="absolute bottom-24 right-5 hidden border border-white/20 px-5 py-4 text-xs uppercase tracking-[0.24em] text-white/75 lg:block">Car Rental &bull; Chiplun &bull; Maharashtra</div>
    </section>
  );
}

function WhyChoose() {
  const features = [
    ["Reliable Service", "Dependable rental assistance for every journey."],
    ["Comfortable Cars", "Clean and comfortable vehicles for everyday and long-distance travel."],
    ["Transparent Rentals", "Simple rental information without confusing pricing."],
    ["Local Expertise", "A car rental service based in Chiplun."],
  ];
  return <section className="bg-offwhite px-5 py-28 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal><p className="label">Why Choose Us</p><h2 className="section-title text-navy">A Better Way to Travel</h2></Reveal><div className="mt-16 grid gap-px border-y border-navy/10 bg-navy/10 md:grid-cols-4">{features.map(([title, text]) => <Reveal key={title} className="group bg-offwhite p-7 transition hover:bg-white"><span className="mb-10 block h-8 w-8 text-blue"><LineIcon /></span><h3 className="text-xl font-medium text-navy">{title}</h3><p className="mt-4 leading-7 text-slate-600">{text}</p></Reveal>)}</div></div></section>;
}

function LineIcon() {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 19h18l4-6H12l-3 6Z" /><path d="M8 19v4m14-4v4M10 25h10" /><circle cx="10" cy="25" r="2" /><circle cx="22" cy="25" r="2" /></svg>;
}

function FeaturedCars({ full = false }: { full?: boolean }) {
  return <section className="overflow-hidden bg-navy px-5 py-28 text-white lg:px-8"><div className="mx-auto max-w-7xl"><Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="label text-gold">Featured Cars</p><h2 className="section-title text-white">Choose Your Ride</h2><p className="mt-4 text-white/62">The right car for every kind of journey.</p></div><Button variant="line" onClick={() => go("cars")}>View Fleet</Button></Reveal><div className="mt-14 flex snap-x gap-5 overflow-x-auto pb-6 car-scroll">{(full ? fleet.concat(fleet) : fleet).map((car, index) => <motion.article key={`${car.id}-${index}`} whileHover={{ y: -8 }} className="min-w-[82vw] snap-start border border-white/10 bg-[#071b35] md:min-w-[420px]"><div className="relative h-64 overflow-hidden"><img src={car.image} alt={car.name} className="h-full w-full object-cover transition duration-700 hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#071b35] via-transparent to-transparent" /></div><div className="p-6"><div className="flex items-start justify-between gap-4"><h3 className="font-serif text-3xl">{car.name}</h3><span className="text-xs uppercase tracking-[0.18em] text-gold">Enquire for Price</span></div><div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-5 text-sm text-white/70"><span>{car.seats}</span><span>{car.transmission}</span><span>{car.fuel}</span></div><div className="mt-6 flex gap-3"><button onClick={() => go(`car-${car.id}`)} className="flex-1 border border-white/15 py-3 text-xs uppercase tracking-[0.18em] transition hover:border-gold hover:text-gold">View Details</button><button onClick={() => go("booking")} className="flex-1 bg-white py-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition hover:bg-gold">Book Now</button></div></div></motion.article>)}</div></div></section>;
}

function ServicesEditorial() {
  return <section className="bg-white px-5 py-28 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]"><Reveal><p className="label">Services</p><h2 className="section-title text-navy">Rental Solutions for Every Journey</h2><div className="mt-10 grid gap-6">{services.map(([title, text]) => <div key={title} className="border-t border-navy/10 pt-6"><h3 className="text-2xl font-medium text-navy">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></div>)}</div></Reveal><Reveal className="grid gap-5 md:grid-cols-2"><img src={images.serviceOne} alt="Comfortable car travel" className="h-[520px] w-full object-cover" /><img src={images.serviceTwo} alt="Outstation rental road" className="mt-16 h-[520px] w-full object-cover md:block" /></Reveal></div></section>;
}

function ChiplunSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return <section className="relative h-[75vh] overflow-hidden bg-navy text-white"><motion.img style={{ y }} src={images.road} alt="Scenic Maharashtra road" className="absolute inset-0 h-[120%] w-full object-cover" /><div className="absolute inset-0 bg-navy/62" /><Reveal className="relative mx-auto flex h-full max-w-7xl items-center px-5 lg:px-8"><div className="max-w-2xl"><p className="label text-gold">Chiplun Travel</p><h2 className="section-title text-white">Start Your Journey From Chiplun</h2><p className="mt-5 text-lg leading-8 text-white/75">From local travel to unforgettable road trips, choose a comfortable car and enjoy the journey ahead.</p><div className="mt-9"><Button variant="light" onClick={() => go("booking")}>Plan Your Journey</Button></div></div></Reveal></section>;
}

function HowTimeline({ page = false }: { page?: boolean }) {
  const steps = [["01", "Choose Your Car", "Browse the available cars."], ["02", "Send Enquiry", "Share your rental requirements."], ["03", "Confirm", "Confirm availability and rental details."], ["04", "Start Your Journey", "Get your car and hit the road."]];
  return <section className={`${page ? "pt-36" : ""} bg-offwhite px-5 py-28 lg:px-8`}><div className="mx-auto max-w-7xl"><Reveal><p className="label">How It Works</p><h2 className="section-title text-navy">A Simple Rental Journey</h2></Reveal><div className="mt-16 grid gap-px bg-navy/10 md:grid-cols-4">{steps.map(([num, title, text]) => <Reveal key={num} className="relative bg-offwhite p-8"><span className="text-sm tracking-[0.28em] text-gold">{num}</span><h3 className="mt-10 text-2xl font-medium text-navy">{title}</h3><p className="mt-4 leading-7 text-slate-600">{text}</p><span className="mt-8 block text-blue md:absolute md:-right-3 md:top-1/2 md:mt-0">-&gt;</span></Reveal>)}</div></div></section>;
}

function TrustSection() {
  return <section className="bg-navy px-5 py-24 text-white lg:px-8"><Reveal className="mx-auto max-w-7xl"><h2 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Simple Booking. Comfortable Travel. Reliable Service.</h2><div className="mt-14 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">{[["100+", "Customers"], ["10+", "Cars"], ["24/7", "Support"]].map(([n, l]) => <div key={l}><strong className="font-serif text-6xl font-normal text-gold">{n}</strong><p className="mt-2 uppercase tracking-[0.2em] text-white/60">{l}</p></div>)}</div><p className="mt-8 text-sm text-white/45">These statistics are editable placeholders and should be replaced with verified business figures.</p></Reveal></section>;
}

function Testimonials() {
  const reviews = [
    ["A smooth enquiry process and comfortable travel experience. The details were explained clearly.", "Customer Name"],
    ["Good option for planning local and outstation travel from Chiplun. Professional communication.", "Customer Name"],
    ["The car rental enquiry was simple, and the service felt reliable for a family journey.", "Customer Name"],
  ];
  return <section className="bg-white px-5 py-28 lg:px-8"><div className="mx-auto max-w-7xl"><Reveal><p className="label">Testimonials</p><h2 className="section-title text-navy">Trusted by Travellers</h2></Reveal><div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 car-scroll">{reviews.map(([text, name]) => <Reveal key={text} className="min-w-[82vw] snap-start border-y border-navy/10 py-8 md:min-w-[420px]"><p className="text-gold">★★★★★</p><p className="mt-6 text-xl leading-8 text-navy">{text}</p><h3 className="mt-8 font-medium text-navy">{name}</h3><p className="text-sm text-slate-500">Chiplun, Maharashtra</p></Reveal>)}</div><p className="mt-6 text-sm text-slate-500">Placeholder reviews can be replaced with real customer testimonials.</p></div></section>;
}

function FAQ() {
  const qs = ["What cars are available for rent?", "Can I rent a car for outstation travel?", "What documents are required?", "How can I book a car?", "What is the rental duration?", "Can I extend my rental?", "How do I contact Swami Krupa Car Rental?"];
  const [open, setOpen] = useState(0);
  return <section className="bg-offwhite px-5 py-28 lg:px-8"><div className="mx-auto max-w-4xl"><Reveal><p className="label">FAQ</p><h2 className="section-title text-navy">Questions Before You Book</h2></Reveal><div className="mt-10 border-t border-navy/10">{qs.map((q, i) => <div key={q} className="border-b border-navy/10"><button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between py-6 text-left text-lg text-navy"><span>{q}</span><span>{open === i ? "-" : "+"}</span></button><AnimatePresence>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-6 leading-7 text-slate-600">Please send an enquiry with your travel details. The team can confirm availability, required documents, rental duration and extension options based on your request.</motion.p>}</AnimatePresence></div>)}</div></div></section>;
}

function FinalCTA() {
  return <section className="relative overflow-hidden bg-navy px-5 py-32 text-white lg:px-8"><img src={images.final} alt="Luxury car on road" className="absolute inset-0 h-full w-full object-cover opacity-45" /><div className="absolute inset-0 bg-navy/65" /><Reveal className="relative mx-auto max-w-7xl"><h2 className="font-serif text-5xl md:text-7xl">Ready for Your Next Journey?</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">Choose your car and make your journey comfortable, convenient and stress-free.</p><div className="mt-10 flex flex-col gap-3 sm:flex-row"><Button variant="light" onClick={() => go("booking")}>Book a Car</Button><Button variant="line" onClick={() => go("contact")}>Contact Us</Button></div></Reveal></section>;
}

function Home() { return <><Hero /><BookingStrip /><WhyChoose /><FeaturedCars /><ServicesEditorial /><ChiplunSection /><HowTimeline /><TrustSection /><Testimonials /><FAQ /><FinalCTA /></>; }

function PageHero({ title, text }: { title: string; text: string }) { return <section className="bg-navy px-5 pb-20 pt-40 text-white lg:px-8"><Reveal className="mx-auto max-w-7xl"><p className="label text-gold">{config.brand}</p><h1 className="font-serif text-6xl md:text-8xl">{title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{text}</p></Reveal></section>; }

function AboutPage() { return <><PageHero title="About" text="A premium car rental presence for Chiplun, designed around clear communication, comfortable vehicles and dependable travel support." /><section className="bg-offwhite px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><Reveal><p className="label">Our Philosophy</p><h2 className="section-title text-navy">Comfort, clarity and confidence before every journey.</h2></Reveal><Reveal className="space-y-6 text-lg leading-8 text-slate-600"><p>Swami Krupa Car Rental Services provides car rental support from Chiplun, Maharashtra for local travel, family trips, business journeys and outstation requirements.</p><p>The website uses editable content placeholders where official business details, phone numbers, fleet counts or company history have not been provided.</p><p>Mission: make rental enquiries simple, professional and easy to confirm.</p></Reveal></div></section><ChiplunSection /><FinalCTA /></>; }

function CarsPage() {
  const [type, setType] = useState("All"); const [seats, setSeats] = useState("All"); const [transmission, setTransmission] = useState("All"); const [fuel, setFuel] = useState("All");
  const filtered = useMemo(() => fleet.filter((c) => (type === "All" || c.type === type) && (seats === "All" || c.seats.includes(seats)) && (transmission === "All" || c.transmission.includes(transmission)) && (fuel === "All" || c.fuel.includes(fuel))), [type, seats, transmission, fuel]);
  return <><PageHero title="Our Cars" text="An editable fleet catalogue. Replace vehicle categories, specifications and photos with the company's confirmed available cars." /><section className="bg-offwhite px-5 py-12 lg:px-8"><div className="mx-auto max-w-7xl"><div className="grid gap-3 md:grid-cols-4">{[["Car Type", ["All", "Sedan", "SUV", "Hatchback", "Executive"], type, setType], ["Seats", ["All", "5", "6", "7"], seats, setSeats], ["Transmission", ["All", "Automatic", "Manual"], transmission, setTransmission], ["Fuel", ["All", "Petrol", "Diesel", "CNG"], fuel, setFuel]].map(([label, options, value, setter]) => <label key={label as string} className="text-xs uppercase tracking-[0.2em] text-slate-500">{label as string}<select value={value as string} onChange={(e) => (setter as (v: string) => void)(e.target.value)} className="mt-2 block w-full border border-navy/10 bg-white p-4 text-sm normal-case tracking-normal text-navy"><>{(options as string[]).map((o) => <option key={o}>{o}</option>)}</></select></label>)}</div><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map((car) => <article key={car.id} className="border border-navy/10 bg-white"><img src={car.image} alt={car.name} className="h-64 w-full object-cover" /><div className="p-6"><h3 className="font-serif text-3xl text-navy">{car.name}</h3><p className="mt-3 text-slate-600">{car.seats} | {car.transmission} | {car.fuel}</p><div className="mt-6 flex gap-3"><Button onClick={() => go(`car-${car.id}`)}>Details</Button></div></div></article>)}</div></div></section></>; }

function CarDetails({ id }: { id: string }) { const car = fleet.find((c) => c.id === id) || fleet[0]; return <><PageHero title={car.name} text="Vehicle details are editable placeholders. Confirm exact availability and specifications before publishing." /><section className="bg-offwhite px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_.8fr]"><Reveal><img src={car.image} alt={car.name} className="h-[560px] w-full object-cover" /><div className="mt-4 grid grid-cols-3 gap-4">{[images.serviceOne, images.road, images.konkan].map((img) => <img key={img} src={img} alt="Vehicle gallery" className="h-32 w-full object-cover" />)}</div></Reveal><Reveal><p className="label">Specifications</p><h2 className="section-title text-navy">Rental-ready comfort</h2><div className="mt-8 space-y-4 border-y border-navy/10 py-6 text-slate-700"><p>{car.seats}</p><p>{car.transmission}</p><p>{car.fuel}</p><p>Price: Enquire for Price</p></div><ul className="mt-8 space-y-3 text-slate-600">{car.features.map((f) => <li key={f}>- {f}</li>)}</ul><div className="mt-10"><Button onClick={() => go("booking")}>Send Rental Enquiry</Button></div></Reveal></div></section></>; }

function ServicesPage() { return <><PageHero title="Services" text="Detailed rental options for local, outstation, family, business and configurable self-drive requirements." /><section className="bg-offwhite px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">{services.map(([title, text]) => <Reveal key={title} className="border-t border-navy/10 bg-white p-8"><h2 className="font-serif text-4xl text-navy">{title}</h2><p className="mt-5 text-lg leading-8 text-slate-600">{text} Share your dates, passenger count and travel plan to receive availability details.</p></Reveal>)}</div></section><FinalCTA /></>; }

function ContactPage() { return <><PageHero title="Contact" text="Send an enquiry or add official contact details before publishing. No unverified phone or email has been invented." /><section className="bg-offwhite px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><Reveal><h2 className="font-serif text-5xl text-navy">Swami Krupa Car Rental Services</h2><div className="mt-8 space-y-4 text-lg text-slate-600"><p>Location: {config.location}</p><p>Phone: Editable official number placeholder</p><p>Email: Editable official email placeholder</p></div><div className="mt-10 h-80 border border-navy/10 bg-white"><iframe title="Chiplun map" src="https://www.google.com/maps?q=Chiplun%2C%20Maharashtra%2C%20India&output=embed" className="h-full w-full" loading="lazy" /></div></Reveal><BookingForm compact /></div></section></>; }

type Enquiry = Record<string, string>;
function BookingForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState<Enquiry | null>(null);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Enquiry; setSent(data); }
  const msg = sent ? encodeURIComponent(`Rental enquiry for ${config.brand}\nName: ${sent.name}\nMobile: ${sent.mobile}\nEmail: ${sent.email}\nPickup: ${sent.pickup}\nPickup Date: ${sent.pickupDate}\nReturn Date: ${sent.returnDate}\nPreferred Car: ${sent.car}\nRental Type: ${sent.rentalType}\nPassengers: ${sent.passengers}\nMessage: ${sent.message}`) : "";
  const wa = config.whatsappNumber ? `https://wa.me/${config.whatsappNumber}?text=${msg}` : `https://wa.me/?text=${msg}`;
  if (sent) return <Reveal className="border border-navy/10 bg-white p-8"><h2 className="font-serif text-4xl text-navy">Enquiry Prepared</h2><p className="mt-4 leading-7 text-slate-600">Thank you. Your rental enquiry details are ready. This demo does not send data to a server; connect the form endpoint before launch.</p><a href={wa} target="_blank" rel="noreferrer" className="mt-8 inline-flex border border-navy bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white">Open WhatsApp Message</a><p className="mt-4 text-sm text-slate-500">WhatsApp number is configurable. No company number has been invented.</p></Reveal>;
  return <Reveal className={`${compact ? "" : "mx-auto max-w-5xl"} border border-navy/10 bg-white p-6 md:p-8`}><h2 className="font-serif text-4xl text-navy">Send Rental Enquiry</h2><form onSubmit={submit} className="mt-8 grid gap-4 md:grid-cols-2">{[["Full Name", "name"], ["Mobile Number", "mobile"], ["Email", "email"], ["Pickup Location", "pickup"], ["Pickup Date", "pickupDate", "date"], ["Return Date", "returnDate", "date"], ["Preferred Car", "car"], ["Rental Type", "rentalType"], ["Number of Passengers", "passengers", "number"]].map(([label, name, type]) => <label key={name} className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}<input required name={name} type={type || "text"} className="mt-2 block w-full border border-navy/10 bg-offwhite p-4 text-sm normal-case tracking-normal text-navy outline-none focus:border-blue" /></label>)}<label className="text-xs uppercase tracking-[0.18em] text-slate-500 md:col-span-2">Message<textarea name="message" rows={5} className="mt-2 block w-full border border-navy/10 bg-offwhite p-4 text-sm normal-case tracking-normal text-navy outline-none focus:border-blue" /></label><button className="bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-blue md:col-span-2">Send Rental Enquiry</button></form></Reveal>;
}

function BookingPage() { return <><PageHero title="Book a Car" text="Submit your rental requirement. Availability, pricing and rental details can be confirmed by the business after enquiry." /><section className="bg-offwhite px-5 py-24 lg:px-8"><BookingForm /></section></>; }

function Footer() { return <footer className="bg-[#030d1d] px-5 py-12 text-white lg:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row"><Logo /><div className="max-w-md text-sm leading-7 text-white/55">Premium car rental enquiry website for Swami Krupa Car Rental Services, Chiplun, Maharashtra. Replace placeholders with verified company details before launch.</div></div></footer>; }

export default function App() {
  const page = useHashPage();
  const content = page === "home" ? <Home /> : page === "about" ? <AboutPage /> : page === "cars" ? <CarsPage /> : page.startsWith("car-") ? <CarDetails id={page.replace("car-", "")} /> : page === "services" ? <ServicesPage /> : page === "how-it-works" ? <><HowTimeline page /><FinalCTA /></> : page === "contact" ? <ContactPage /> : page === "booking" ? <BookingPage /> : <Home />;
  return <div className="min-h-screen overflow-x-hidden bg-offwhite font-sans text-navy"><Header page={page} /><AnimatePresence mode="wait"><motion.main key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>{content}</motion.main></AnimatePresence><Footer /><button onClick={() => go("booking")} className="fixed inset-x-4 bottom-4 z-50 bg-navy px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-2xl shadow-navy/30 lg:hidden">Book a Car</button></div>;
}