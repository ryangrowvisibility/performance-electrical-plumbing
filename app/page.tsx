import Image from "next/image";
import RevealSection from "./components/RevealSection";

const PHONE = "(209) 521-0433";
const PHONE_HREF = "tel:+12095210433";

const PHOTOS = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGyJAhTkQiy48p0KoTzQ3vzEEMfTv8pdmf82udN3q_x3iXhYGwxwEU22YTrThr9lGza0kehjmE1fH8IRd0Lmj6_ijG94z3MuuGwahhHBcKXQJqzmZC3WFFa1FXpVqGcBjl25Y8=w408-h271-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGW-lTKVbtRtmTc5Af76XmUu84xG7uqdk6qHyo0fQ5s6FcdyG_5Atm87IPekJC1Bd9V-BbcMv3mUpwJQyzRkX4EQcj3-2Tgw1M3Nsag4vmaIlShev_5Xnfm8qelqPAm-7aq_s-CyFmZDKU=w224-h298-k",
];

const services = [
  {
    trade: "Electrical",
    color: "oklch(0.62 0.140 56)",
    items: [
      { title: "Electrical Installation", desc: "Outlet installation, circuit work, lighting, and electrical panel assessment by trained and licensed technicians." },
      { title: "Electrical Inspection", desc: "Thorough inspection of residential electrical systems to identify hazards, code issues, and upgrade opportunities." },
      { title: "Gas Line Services", desc: "Safe gas line inspection, repair, and connection services for appliances and home systems." },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    trade: "Plumbing",
    color: "oklch(0.38 0.110 240)",
    items: [
      { title: "Plumbing Repair", desc: "Toilet repair, pipe work, shut-off valve replacement, garbage disposal, and dishwasher installation." },
      { title: "Water Heater Service", desc: "Water heater installation and repair — same-day response available for urgent situations." },
      { title: "Emergency Plumbing", desc: "Fast response for urgent plumbing issues. Same-day assessment and service when you need it most." },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "Called with an urgent water heater issue. Performance came out the same day, assessed the problem, and had a new unit installed within two days. Very polite and professional — I would highly recommend them.",
    author: "Debora L.",
    service: "Water Heater Installation",
  },
  {
    quote:
      "My range hood was making loud noises. The team quickly diagnosed the issue and returned to replace the motor. Professional, thorough, and they genuinely care about doing the job right.",
    author: "Naomi M.",
    service: "Appliance Repair",
  },
  {
    quote:
      "Bob and his team have been our go-to for electrical work for years. Honest assessments, fair pricing, and the work is always done correctly. Real professionals.",
    author: "Google Reviewer",
    service: "Electrical Work",
  },
  {
    quote:
      "Same-day service for a plumbing emergency. The technician was courteous, explained everything clearly, and got it fixed quickly. Could not ask for better service.",
    author: "Google Reviewer",
    service: "Plumbing Repair",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Performance Electrical & Plumbing",
    description:
      "Performance Electrical & Plumbing is a Modesto-based full-service electrical and plumbing contractor with 22+ years of experience and 340 Google reviews. Serving Stanislaus County.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4609 Glass Ct #1",
      addressLocality: "Modesto",
      addressRegion: "CA",
      postalCode: "95357",
      addressCountry: "US",
    },
    telephone: PHONE,
    areaServed: "Modesto, CA and Stanislaus County",
    openingHours: ["Mo-Th 07:00-17:00", "Fr 07:00-16:00"],
    priceRange: "$$",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Performance%20Electrical%20%26%20Plumbing&query_place_id=ChIJ-WJjjdpQkIAR2Qte52C3fSE",
    sameAs: [
      "https://www.yelp.com/biz/performance-electrical-modesto",
      "https://nextdoor.com/pages/performance-electrical-co-modesto-ca/",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.4",
      reviewCount: "340",
      bestRating: "5",
    },
    employee: {
      "@type": "Person",
      name: "Robert Strandwold",
      jobTitle: "Owner",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 22,
    },
    foundingDate: "2003",
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "CSLB License #582810" },
      { "@type": "EducationalOccupationalCredential", name: "CSLB License #802891" },
      { "@type": "EducationalOccupationalCredential", name: "CSLB License #901577" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "oklch(0.98 0.004 220)",
          borderColor: "oklch(0.92 0.008 220)",
          fontFamily: "'Source Sans 3', sans-serif",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div>
            <span className="font-bold text-lg" style={{ fontFamily: "'Arvo', serif", color: "oklch(0.22 0.060 240)" }}>
              Performance
            </span>
            <span className="text-sm font-medium ml-2" style={{ color: "oklch(0.50 0.040 240)" }}>
              Electrical &amp; Plumbing
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm" style={{ color: "oklch(0.45 0.030 240)" }} aria-label="Primary navigation">
            <a href="#services" className="hover:opacity-70 transition-opacity duration-200 cursor-pointer">Services</a>
            <a href="#reviews" className="hover:opacity-70 transition-opacity duration-200 cursor-pointer">Reviews</a>
            <a href="#about" className="hover:opacity-70 transition-opacity duration-200 cursor-pointer">About</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity duration-200 cursor-pointer">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-all duration-200 active:scale-[0.97] cursor-pointer"
            style={{ background: "oklch(0.38 0.110 240)" }}
            aria-label={`Call Performance Electrical at ${PHONE}`}
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main>
        {/* HERO — social proof first */}
        <section
          className="relative overflow-hidden"
          style={{ background: "oklch(0.22 0.060 240)", minHeight: "100dvh" }}
          aria-label="Hero"
        >
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(oklch(0.80 0.020 220) 1px, transparent 1px), linear-gradient(90deg, oklch(0.80 0.020 220) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          <div className="max-w-6xl mx-auto px-6 relative z-10 flex items-center" style={{ minHeight: "100dvh" }}>
            <div className="grid lg:grid-cols-2 gap-16 py-24 items-center w-full">
              {/* Left: text */}
              <div>
                {/* Social proof badge */}
                <div
                  className="inline-flex items-center gap-3 rounded-xl px-5 py-3 mb-10"
                  style={{ background: "oklch(0.30 0.070 240)" }}
                >
                  <div className="flex gap-0.5" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="oklch(0.72 0.150 78)" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-medium" style={{ color: "oklch(0.85 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}>
                    340 Google Reviews &mdash; 4.4 Stars
                  </span>
                </div>

                <h1
                  className="font-bold leading-tight mb-6 text-white"
                  style={{
                    fontFamily: "'Arvo', serif",
                    fontSize: "clamp(40px, 6vw, 72px)",
                  }}
                >
                  Modesto&apos;s Most{" "}
                  <span style={{ color: "oklch(0.72 0.150 78)" }}>Reviewed</span>{" "}
                  Electrical &amp; Plumbing Team
                </h1>

                <p
                  className="text-xl leading-relaxed mb-10"
                  style={{ color: "oklch(0.75 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  340 Google reviews. 22 years serving Stanislaus County. Licensed, insured, and ready for your project today.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white hover:opacity-90 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                    style={{ background: "oklch(0.62 0.140 56)", fontFamily: "'Source Sans 3', sans-serif" }}
                    aria-label="Call for service"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Call {PHONE}
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-medium border transition-all duration-200 cursor-pointer"
                    style={{ borderColor: "oklch(0.40 0.060 240)", color: "oklch(0.78 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    Our Services
                  </a>
                </div>

                {/* Trust stats */}
                <div
                  className="grid grid-cols-3 gap-6 mt-14 pt-10"
                  style={{ borderTop: "1px solid oklch(0.32 0.050 240)" }}
                >
                  {[
                    { val: "340", label: "Google Reviews" },
                    { val: "22+", label: "Years in Business" },
                    { val: "22", label: "Team Members" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-3xl font-bold" style={{ fontFamily: "'Arvo', serif", color: "oklch(0.72 0.150 78)" }}>
                        {s.val}
                      </div>
                      <div className="text-xs mt-1" style={{ color: "oklch(0.62 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: photos */}
              <div className="hidden lg:grid grid-cols-1 gap-4">
                {PHOTOS.map((url, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden aspect-video relative">
                    <Image
                      src={url}
                      alt={i === 0 ? "Performance Electrical technician on a job" : "Performance Electrical plumbing work"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 0vw, 40vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24" aria-label="Services">
          <div className="max-w-6xl mx-auto px-6">
            <RevealSection>
              <div className="mb-16">
                <span
                  className="text-sm font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.62 0.140 56)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Services
                </span>
                <h2
                  className="text-4xl md:text-5xl font-bold mt-3"
                  style={{ fontFamily: "'Arvo', serif", color: "oklch(0.22 0.060 240)" }}
                >
                  Electrical &amp; Plumbing Under One Roof
                </h2>
                <p
                  className="mt-4 text-lg max-w-xl"
                  style={{ color: "oklch(0.45 0.030 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  One company handles both trades — fewer calls, faster resolution, and consistent workmanship across every job.
                </p>
              </div>
            </RevealSection>

            <div className="grid lg:grid-cols-2 gap-10">
              {services.map((trade, ti) => (
                <RevealSection key={trade.trade} delay={ti * 80}>
                  {/* Trade header */}
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{ background: "oklch(0.94 0.008 220)" }}
                  >
                    <div
                      className="px-8 py-5 flex items-center gap-4"
                      style={{ background: "oklch(0.22 0.060 240)" }}
                    >
                      <div style={{ color: trade.color }}>{trade.icon}</div>
                      <h3
                        className="text-xl font-bold text-white"
                        style={{ fontFamily: "'Arvo', serif" }}
                      >
                        {trade.trade} Services
                      </h3>
                    </div>
                    <div className="divide-y" style={{ borderColor: "oklch(0.89 0.010 220)" }}>
                      {trade.items.map((item) => (
                        <div key={item.title} className="px-8 py-6">
                          <h4
                            className="font-semibold text-base mb-1.5"
                            style={{ color: "oklch(0.22 0.060 240)", fontFamily: "'Arvo', serif" }}
                          >
                            {item.title}
                          </h4>
                          <p
                            className="text-sm leading-relaxed"
                            style={{ color: "oklch(0.45 0.025 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                          >
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section
          id="reviews"
          className="py-24"
          style={{ background: "oklch(0.94 0.008 220)" }}
          aria-label="Customer reviews"
        >
          <div className="max-w-6xl mx-auto px-6">
            <RevealSection>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                <div>
                  <span
                    className="text-sm font-semibold uppercase tracking-widest"
                    style={{ color: "oklch(0.62 0.140 56)", fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    Reviews
                  </span>
                  <h2
                    className="text-4xl md:text-5xl font-bold mt-3"
                    style={{ fontFamily: "'Arvo', serif", color: "oklch(0.22 0.060 240)" }}
                  >
                    What 340 Customers Say
                  </h2>
                </div>
                <div
                  className="flex items-center gap-4 rounded-xl px-6 py-4 shrink-0"
                  style={{ background: "oklch(0.22 0.060 240)" }}
                >
                  <div>
                    <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Arvo', serif" }}>4.4</div>
                    <div className="flex gap-0.5 mt-1" aria-label="4.4 stars">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="14" height="14" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={i < 4 ? "oklch(0.72 0.150 78)" : "oklch(0.40 0.060 240)"} />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "oklch(0.62 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    340 reviews<br />on Google
                  </div>
                </div>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <RevealSection key={i} delay={i * 60}>
                  <figure
                    className="rounded-2xl p-8 h-full flex flex-col"
                    style={{ background: "oklch(0.98 0.004 220)" }}
                  >
                    <div className="flex gap-1 mb-5" aria-label="5 stars">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="oklch(0.62 0.140 56)" />
                        </svg>
                      ))}
                    </div>
                    <blockquote
                      className="text-base leading-relaxed flex-1"
                      style={{ color: "oklch(0.32 0.040 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption
                      className="mt-5 pt-5 flex items-center gap-3"
                      style={{ borderTop: "1px solid oklch(0.90 0.008 220)" }}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                        style={{ background: "oklch(0.38 0.110 240)" }}
                        aria-hidden="true"
                      >
                        {t.author[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: "oklch(0.22 0.060 240)", fontFamily: "'Arvo', serif" }}>{t.author}</div>
                        <div className="text-xs" style={{ color: "oklch(0.52 0.025 240)", fontFamily: "'Source Sans 3', sans-serif" }}>{t.service}</div>
                      </div>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>

            <RevealSection delay={240}>
              <div className="mt-10 text-center">
                <a
                  href="https://www.yelp.com/biz/performance-electrical-modesto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:underline cursor-pointer"
                  style={{ color: "oklch(0.38 0.110 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  View on Yelp
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24" aria-label="About Performance Electrical">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <RevealSection>
                <span
                  className="text-sm font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.62 0.140 56)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  About Us
                </span>
                <h2
                  className="text-4xl md:text-5xl font-bold mt-3 leading-tight"
                  style={{ fontFamily: "'Arvo', serif", color: "oklch(0.22 0.060 240)" }}
                >
                  22 Years Serving Modesto
                </h2>
                <p
                  className="mt-6 text-lg leading-relaxed"
                  style={{ color: "oklch(0.42 0.030 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Founded in April 2003 by Robert Strandwold, Performance Electrical and Plumbing has grown into a 22-person team serving residential customers throughout Modesto and Stanislaus County. Bob is personally mentioned by name in dozens of Google reviews as a trustworthy, responsive point of contact.
                </p>
                <p
                  className="mt-4 text-lg leading-relaxed"
                  style={{ color: "oklch(0.42 0.030 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  The dual-trade model means customers deal with one company for both electrical and plumbing work — fewer contractors, faster turnaround, and consistent quality across both trades.
                </p>
              </RevealSection>

              <RevealSection delay={120}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: "2003", label: "Year Founded" },
                    { num: "22", label: "Team Members" },
                    { num: "340", label: "Google Reviews" },
                    { num: "4.4\u2605", label: "Average Rating" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl p-6 flex flex-col"
                      style={{ background: "oklch(0.94 0.008 220)" }}
                    >
                      <span
                        className="text-4xl font-bold"
                        style={{ fontFamily: "'Arvo', serif", color: "oklch(0.38 0.110 240)" }}
                      >
                        {s.num}
                      </span>
                      <span
                        className="text-sm mt-1"
                        style={{ color: "oklch(0.48 0.025 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Credentials */}
                <div
                  className="mt-6 rounded-xl p-6"
                  style={{ background: "oklch(0.94 0.008 220)" }}
                >
                  <div
                    className="text-xs font-semibold uppercase tracking-widest mb-4"
                    style={{ color: "oklch(0.52 0.025 240)", fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    CSLB Licenses
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["#582810", "#802891", "#901577"].map((lic) => (
                      <span
                        key={lic}
                        className="text-sm px-3 py-1.5 rounded-lg font-medium"
                        style={{ background: "oklch(0.22 0.060 240)", color: "oklch(0.78 0.020 220)", fontFamily: "'Arvo', serif" }}
                      >
                        {lic}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-24"
          style={{ background: "oklch(0.22 0.060 240)" }}
          aria-label="Contact"
        >
          <div className="max-w-3xl mx-auto px-6 text-center">
            <RevealSection>
              <h2
                className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
                style={{ fontFamily: "'Arvo', serif" }}
              >
                Ready to Schedule Service?
              </h2>
              <p
                className="text-xl mb-10 max-w-lg mx-auto"
                style={{ color: "oklch(0.72 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Call our office directly. 22 years of experience means your problem gets solved right the first time.
              </p>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl text-lg font-bold text-white hover:opacity-90 transition-all duration-200 active:scale-[0.97] cursor-pointer mb-12"
                style={{ background: "oklch(0.62 0.140 56)", fontFamily: "'Source Sans 3', sans-serif" }}
                aria-label={`Call Performance Electrical at ${PHONE}`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {PHONE}
              </a>

              <div
                className="grid sm:grid-cols-3 gap-6 pt-8"
                style={{ borderTop: "1px solid oklch(0.32 0.050 240)" }}
              >
                {[
                  { label: "Hours", lines: ["Mon-Thu 7am-5pm", "Fri 7am-4pm"] },
                  { label: "Service Area", lines: ["Modesto, CA", "Stanislaus County"] },
                  { label: "Address", lines: ["4609 Glass Ct #1", "Modesto, CA 95357"] },
                ].map((col) => (
                  <div key={col.label}>
                    <div
                      className="text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: "oklch(0.52 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      {col.label}
                    </div>
                    {col.lines.map((line) => (
                      <div
                        key={line}
                        className="text-sm"
                        style={{ color: "oklch(0.72 0.020 220)", fontFamily: "'Source Sans 3', sans-serif" }}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className="py-8"
        style={{ background: "oklch(0.14 0.040 240)" }}
        aria-label="Footer"
      >
        <div
          className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm"
          style={{ color: "oklch(0.48 0.025 240)", fontFamily: "'Source Sans 3', sans-serif" }}
        >
          <div>
            <span className="text-white font-bold" style={{ fontFamily: "'Arvo', serif" }}>Performance Electrical &amp; Plumbing</span>
            {" "}&mdash; Modesto, CA &mdash; Est. 2003
          </div>
          <div className="flex items-center gap-6">
            <a href="https://www.yelp.com/biz/performance-electrical-modesto" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 cursor-pointer" aria-label="Yelp profile">
              Yelp
            </a>
            <a href="https://nextdoor.com/pages/performance-electrical-co-modesto-ca/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 cursor-pointer" aria-label="Nextdoor profile">
              Nextdoor
            </a>
            <a href={PHONE_HREF} className="hover:text-white transition-colors duration-200 cursor-pointer">{PHONE}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
