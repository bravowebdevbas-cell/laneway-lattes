import { useEffect, useRef, useState } from "react";
// Tailwind assumed enabled
// at the top of your component's JSX (anywhere in the tree is fine)
<>
  <title>Laneway & Lattes — Specialty Coffee & Brunch in Melbourne</title>
  <meta
    name="description"
    content="Sweet, balanced espresso, colourful brunch, and house-baked pastries. Open daily in a sunny laneway nook."
  />
  <link rel="canonical" href="https://www.lanewayandlattes.example" />
  {/* Open Graph */}
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Laneway & Lattes — Specialty Coffee & Brunch in Melbourne" />
  <meta property="og:description" content="Sweet espresso, colourful brunch, and house-baked pastries." />
  <meta property="og:url" content="https://www.lanewayandlattes.example" />
  <meta property="og:image" content="https://www.lanewayandlattes.example/og-image.jpg" />
  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  {/* JSON-LD */}
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CafeOrCoffeeShop",
      name: "Laneway & Lattes",
      url: "https://www.lanewayandlattes.example",
      image: "https://www.lanewayandlattes.example/og-image.jpg",
      telephone: "+61-3-5550-1234",
      address: { "@type": "PostalAddress", addressLocality: "Melbourne", addressRegion: "VIC", addressCountry: "AU" },
      servesCuisine: ["Coffee", "Brunch", "Bakery"],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "07:00", closes: "15:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday","Sunday"], opens: "07:30", closes: "15:30" }
      ],
      priceRange: "$$"
    })}
  </script>
</>
/* ================= Fade-in on scroll helper ================= */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.unobserve(el);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, revealClass: shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4" };
}

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const { ref, revealClass } = useReveal();
  return (
    <Tag
      ref={ref}
      {...rest}
      className={`${className} ${revealClass} transition-all duration-700 ease-out`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ============ Active section + smooth scrolling ============= */
function useActiveSection(ids, offset = 72) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const handler = () => {
      const candidates = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Number.POSITIVE_INFINITY };
        const top = el.getBoundingClientRect().top - offset;
        return { id, top };
      });
      const passed = candidates.filter((c) => c.top <= 0);
      const current = (passed.length ? passed[passed.length - 1] : candidates.sort((a,b)=>a.top-b.top)[0])?.id ?? ids[0];
      setActive(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [ids, offset]);
  return active;
}

const navItems = [
  { href: "#menu", id: "menu", label: "Menu" },
  { href: "#about", id: "about", label: "About" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
  { href: "#visit", id: "visit", label: "Visit" },
];

function smoothScrollTo(selector, offset = 96) {
  const el = document.querySelector(selector);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/* ===================== Booking time grid ==================== */
const OPEN_MIN = 7 * 60; // 07:00
const CLOSE_MIN = 15 * 60 + 30; // 15:30
const STEP = 30; // minutes
function minutesToLabel(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h >= 12 ? "pm" : "am";
  const hr12 = ((h + 11) % 12) + 1;
  return `${hr12}:${String(m).padStart(2, "0")} ${ampm}`;
}
function buildSlots() {
  const out = [];
  for (let t = OPEN_MIN; t <= CLOSE_MIN; t += STEP) out.push(minutesToLabel(t));
  return out;
}
const TIME_SLOTS = buildSlots();

const HOURS = [
  ["Monday", "7:00am - 3:00pm"],
  ["Tuesday", "7:00am - 3:00pm"],
  ["Wednesday", "7:00am - 3:00pm"],
  ["Thursday", "7:00am - 3:00pm"],
  ["Friday", "7:00am - 3:00pm"],
  ["Saturday", "7:30am - 3:30pm"],
  ["Sunday", "7:30am - 3:30pm"],
];

export default function CafeSite() {
  const active = useActiveSection(navItems.map((n) => n.id));
  const [selectedTime, setSelectedTime] = useState("");

  return (
    <div className="font-inter bg-[#F7F8FB] text-slate-800">

      {/* Skip link for accessibility */}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white border rounded px-3 py-1">
        Skip to main content
      </a>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-6xl mx-auto h-14 sm:h-16 px-3 sm:px-4 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label="Laneway & Lattes home">
            <svg
              viewBox="0 0 200 200"
              className="w-7 h-7 shrink-0 transition-transform duration-300 hover:scale-105"
              aria-hidden="true"
            >
              <rect rx="24" width="200" height="200" fill="#FFFFFF" />
              <circle cx="100" cy="100" r="72" fill="#F4F6FA" stroke="rgba(0,0,0,.08)" />
              <path d="M50 120h100a12 12 0 0 1 -12 12H62a12 12 0 0 1 -12 -12z" fill="#F6C68F" />
              <rect x="60" y="80" width="80" height="40" rx="10" fill="#F6C68F" />
            </svg>
            <span className="font-extrabold text-base sm:text-lg">Laneway &amp; Lattes</span>
          </div>

          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-6 lg:gap-8 text-sm md:text-base">
              {navItems.map(({ href, id, label }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); smoothScrollTo(href, 72); }}
                    className={`relative px-1.5 py-2 uppercase tracking-[0.14em] md:tracking-[0.22em] font-medium transition-colors duration-200 ${
                      active === id ? "text-amber-700" : "text-slate-600 hover:text-slate-900"
                    } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-amber-600 after:w-0 hover:after:w-full after:transition-all after:duration-300 ${
                      active === id ? "after:w-full" : ""
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#book"
            onClick={(e) => { e.preventDefault(); smoothScrollTo("#book", 72); }}
            className="ml-3 px-3 py-1.5 rounded-full text-sm sm:text-base uppercase tracking-[0.12em] sm:tracking-[0.18em] border border-amber-300 bg-amber-100 text-amber-900 transition-all duration-200 hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          >
            Book a Table
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <Reveal as="section" className="max-w-6xl mx-auto px-4 py-12 sm:py-16 grid md:grid-cols-2 gap-8 scroll-mt-28">
          <Reveal delay={0}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-3">
              Specialty coffee and all-day brunch in a sunny laneway nook.
            </h1>
            <p className="text-slate-700/90 text-base sm:text-lg mb-6 max-w-2xl">
              At <strong>Laneway &amp; Lattes</strong>, we pull sweet, balanced shots, bake in-house daily,
              and plate vibrant brunch classics with a Melbourne twist.
            </p>
            <ul className="flex flex-wrap gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-600" aria-label="Highlights">
              {["Single-origin espresso", "House-baked pastries", "Vegetarian & GF options", "Dog-friendly seating"].map((t) => (
                <li key={t} className="border border-amber-200 bg-amber-50 text-amber-800 px-3 py-1 rounded-full">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <article className="group border border-gray-200 rounded-xl bg-white p-4 sm:p-5 shadow-sm">
              <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
                <img
                  src="/specialdrink.png"
                  alt="This week's feature: Kenya Nyeri AA coffee"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <h2 className="font-semibold text-xl md:text-2xl mb-2">This week’s feature</h2>
              <p className="text-slate-600 mb-3">
                Kenya Nyeri AA — notes of blackcurrant, candied orange and cocoa. Try it as a long black or V60.
              </p>
              <a
                href="#menu"
                onClick={(e) => { e.preventDefault(); smoothScrollTo("#menu", 72); }}
                className="inline-block px-4 py-2 rounded-full border border-amber-300 bg-amber-100 text-amber-900 transition-all duration-200 hover:bg-amber-200"
              >
                See full menu
              </a>
            </article>
          </Reveal>
        </Reveal>

        {/* MENU */}
        <Reveal as="section" id="menu" className="max-w-6xl mx-auto px-4 py-12 sm:py-16 scroll-mt-28 rounded-2xl border border-gray-200 bg-white/90 shadow-sm">
          <Reveal delay={0}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Menu</h2>
            <p className="text-slate-600 text-base sm:text-lg mb-6">
              Quality coffee, colourful brunch, and baked-that-morning sweets.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {[0, 1].map((col) => (
              <Reveal
                key={col}
                delay={col * 100}
                className="border border-gray-200 rounded-xl bg-white p-4 sm:p-5 shadow-sm"
              >
                <h3 className="font-semibold text-lg sm:text-xl mb-4">
                  {col === 0 ? "Coffee & Drinks" : "Brunch"}
                </h3>
                <div className="grid grid-cols-[1fr_auto] gap-3 text-sm sm:text-base">
                  {col === 0 ? (
                    <>
                      <div><h4 className="font-medium">Flat White</h4><p className="text-slate-600">Velvety, balanced — our house staple.</p></div><div>$5.0</div>
                      <div><h4 className="font-medium">Cold Brew</h4><p className="text-slate-600">12-hour steep, bright and refreshing.</p></div><div>$6.5</div>
                      <div><h4 className="font-medium">Matcha Latte</h4><p className="text-slate-600">Stone-ground matcha with silky milk.</p></div><div>$6.0</div>
                      <div><h4 className="font-medium">Cappuccino</h4><p className="text-slate-600">Rich espresso with frothy milk & cocoa.</p></div><div>$5.0</div>
                      <div><h4 className="font-medium">Iced Latte</h4><p className="text-slate-600">Espresso over ice, cold milk.</p></div><div>$6.0</div>
                      <div><h4 className="font-medium">Chai Latte</h4><p className="text-slate-600">Spiced tea blend with steamed milk.</p></div><div>$5.5</div>
                    </>
                  ) : (
                    <>
                      <div><h4 className="font-medium">Laneway Avo</h4><p className="text-slate-600">Sourdough, avocado smash, feta, chilli oil, lemon.</p></div><div>$18</div>
                      <div><h4 className="font-medium">Chilli Scramble</h4><p className="text-slate-600">Soft eggs, sambal, spring onion, parmesan, croissant.</p></div><div>$19</div>
                      <div><h4 className="font-medium">Banana Bread</h4><p className="text-slate-600">Walnut crumble, espresso butter.</p></div><div>$8</div>
                      <div><h4 className="font-medium">Eggs Benedict</h4><p className="text-slate-600">Poached eggs, hollandaise, ham on brioche.</p></div><div>$20</div>
                      <div><h4 className="font-medium">French Toast</h4><p className="text-slate-600">Brioche, maple syrup, seasonal berries.</p></div><div>$17</div>
                      <div><h4 className="font-medium">Smoked Salmon Bagel</h4><p className="text-slate-600">Cream cheese, capers, dill.</p></div><div>$16</div>
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="text-slate-600 mt-3 text-sm">
              Ask about decaf, alt milks (+$0.8), and gluten-free bread (+$1).
            </p>
          </Reveal>
        </Reveal>

        {/* ABOUT */}
        <Reveal as="section" id="about" className="max-w-6xl mx-auto px-4 py-12 sm:py-16 scroll-mt-28 rounded-2xl border border-gray-200 bg-white/90 shadow-sm grid md:grid-cols-2 gap-8">
          <Reveal delay={0}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">About</h2>
            <p className="text-slate-700 text-base sm:text-lg">
              <strong>Locally roasted, community focused.</strong> We are a small crew obsessed with great coffee and good times.
              Our beans rotate monthly and our produce is sourced from Melbourne markets.
            </p>
            <div className="mt-6">
              <ul className="text-slate-700 text-sm sm:text-base rounded-xl overflow-hidden border border-gray-200" aria-label="Trading hours">
                {HOURS.map(([day, time]) => (
                  <li key={day} className="flex items-center justify-between px-4 py-2 bg-white odd:bg-slate-50">
                    <span className="font-medium">{day}</span>
                    <time>{time}</time>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100} className="border border-gray-200 rounded-xl bg-white p-4 sm:p-5 shadow-sm">
            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
              <img
                src="/coffeeandcross.png"
                alt="Coffee and croissant on a white plate"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <h3 className="font-semibold text-xl md:text-2xl mb-2">House Rules</h3>
            <ul className="list-disc list-inside text-slate-600 text-base">
              <li>Vegan and GF friendly — just ask</li>
              <li>Keep cups welcome</li>
              <li>Dogs on lead, outside seating</li>
            </ul>
          </Reveal>
        </Reveal>

        {/* GALLERY */}
        <Reveal as="section" id="gallery" className="max-w-6xl mx-auto px-4 py-12 sm:py-16 scroll-mt-28 rounded-2xl border border-gray-200 bg-white/90 shadow-sm">
          <Reveal delay={0}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Gallery</h2>
            <p className="text-slate-600 text-base sm:text-lg mb-6">A peek at our cosy corner and colourful plates.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { src: "/pancakes.png", alt: "Stack of pancakes with syrup and butter" },
              { src: "/eggandavotoast.png", alt: "Egg and avocado toast with chilli flakes" },
              { src: "/coffeeandcross.png", alt: "Flat white coffee and croissant" },
            ].map((img, i) => (
              <Reveal key={i} delay={i * 100} className="group border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
                <figure className="aspect-[4/3] overflow-hidden rounded-t-xl">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* VISIT / CONTACT + BOOK */}
        <Reveal as="section" id="visit" className="max-w-6xl mx-auto px-4 py-12 sm:py-16 scroll-mt-28 rounded-2xl border border-gray-200 bg-white/90 shadow-sm grid md:grid-cols-2 gap-8">
          <Reveal delay={0} className="border border-gray-200 rounded-xl bg-white p-4 sm:p-5 shadow-sm">
            <h2 className="font-semibold text-xl md:text-2xl mb-2">Contact</h2>
            <p className="text-slate-600">
              Call <a className="underline" href="tel:+61355501234">(03) 5550 1234</a> or email{" "}
              <a className="underline" href="mailto:hello@lanewayandlattes.com">hello@lanewayandlattes.com</a>
            </p>
            <div
              className="h-64 sm:h-[280px] grid place-items-center rounded-xl border border-gray-200 text-slate-500"
              aria-label="Map"
              style={{ background: "radial-gradient(600px 300px at 30% 40%, rgba(246,198,143,.35), transparent 60%), radial-gradient(600px 300px at 70% 60%, rgba(134,239,172,.3), transparent 60%)" }}
            >
              Map embed placeholder
            </div>
          </Reveal>

          <Reveal delay={100} id="book" className="border border-gray-200 rounded-xl bg-white p-4 sm:p-5 shadow-sm">
            <h2 className="font-semibold text-xl md:text-2xl mb-2">Book a Table</h2>
            <p className="text-slate-600 text-base">Small groups welcome. For 8+ please call.</p>

            <form
              action="https://formspree.io/f/your-id"
              method="POST"
              className="grid gap-3"
              aria-label="Booking form"
            >
              <label className="sr-only" htmlFor="name">Full name</label>
              <input id="name" name="name" required placeholder="Full name" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300" />

              <label className="sr-only" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="Email" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="date" className="text-sm font-medium text-slate-700">Preferred date</label>
                  <input id="date" name="date" type="date" required className="compact w-44 rounded-lg border border-gray-300 bg-white px-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300" />
                </div>

                {/* Custom time slot grid */}
                <input type="hidden" name="time" value={selectedTime} />
                <div>
                  <div className="text-sm font-medium mb-1">Select a time</div>
                  <div role="radiogroup" aria-label="Select a time" className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={selectedTime === t}
                        aria-label={`Time ${t}`}
                        onClick={() => setSelectedTime(t)}
                        className={`px-2 py-2 rounded-lg border text-sm transition-all ${
                          selectedTime === t
                            ? "border-amber-400 bg-amber-100 text-amber-900 shadow-sm"
                            : "border-gray-300 bg-white text-slate-800 hover:border-amber-300"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Open 7:00am–3:30pm (every 30 minutes)</p>
                </div>
              </div>

              <label className="sr-only" htmlFor="party">Party size</label>
              <select id="party" name="party" required className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-300">
                <option value="">Party size</option>
                <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option>
              </select>

              <label className="sr-only" htmlFor="notes">Notes</label>
              <textarea id="notes" name="notes" placeholder="Dietaries, pram, high chair, etc." className="min-h-[120px] rounded-xl border border-gray-300 bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300" />

              <button type="submit" className="rounded-xl border border-amber-300 bg-amber-100 text-amber-900 px-5 py-3 font-semibold transition-all duration-200 hover:bg-amber-200">
                Request booking
              </button>
            </form>
          </Reveal>
        </Reveal>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-6 text-slate-600 text-sm sm:text-base">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <small>&copy; {new Date().getFullYear()} Laneway &amp; Lattes. All rights reserved.</small>
          <nav aria-label="Footer">
            <ul className="flex gap-4">
              <li><a href="#" className="transition-colors hover:text-slate-900 underline-offset-4 hover:underline">Instagram</a></li>
              <li><a href="#" className="transition-colors hover:text-slate-900 underline-offset-4 hover:underline">TikTok</a></li>
              <li><a href="mailto:hello@lanewayandlattes.com" className="transition-colors hover:text-slate-900 underline-offset-4 hover:underline">Email</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
