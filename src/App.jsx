import { useEffect, useId, useRef, useState } from "react";
import {
  filters,
  formEmail,
  landlineDisplay,
  landlineHref,
  nav,
  phoneDisplay,
  phoneHref,
  photos,
  publicEmail,
  reviews,
  services,
  whatsappHref,
} from "./content.js";

const EMERGENCY = "Urgent 24/7 Emergency";
const PLANNED = "Scheduled Quote / Project";
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("riakona-theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <div className="sticky top-0 z-50 shadow-[0_10px_28px_rgba(0,64,126,0.28)]">
      <div className="border-b border-white/10 bg-navy text-xs font-medium text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-6 py-2 sm:px-8">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open 24 Hours, Monday – Sunday · Pretoria Central, Gauteng
          </span>
          <span className="hidden md:inline">515 Hollard Place, 323 Jeff Masemola Street, Pretoria Central</span>
          <a href={landlineHref} className="hidden no-underline transition hover:text-brand md:inline">
            Office: {landlineDisplay}
          </a>
          <a href={`mailto:${publicEmail}`} className="hidden no-underline transition hover:text-brand lg:inline">
            {publicEmail}
          </a>
        </div>
      </div>

      <header className="border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="relative flex h-14 items-center">
            <a href="#top" className="flex items-center gap-2.5">
              <img src={asset("logo.png")} alt="" className="h-9 w-9 object-contain" />
              <span>
                <span className="block font-display text-base font-extrabold leading-none tracking-tight text-navy">
                  RIAKONA
                </span>
                <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-wider text-brand sm:block">
                  Electrical Solutions & Projects
                </span>
              </span>
            </a>

            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium text-navy lg:flex">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-brand">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={dark}
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy transition hover:border-brand hover:text-brand"
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="rounded-xl border border-line p-2 text-slate-800 lg:hidden"
              >
                <MenuIcon />
              </button>
            </div>
          </div>

          {open && (
            <div className="space-y-1 border-t border-line py-4 text-sm text-slate-700 lg:hidden">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-grid relative overflow-hidden pb-24 pt-10 text-navy sm:pb-36 sm:pt-28 lg:pt-32">
      <img
        src={asset("photos/cabinet.jpg")}
        alt=""
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[62%] object-cover object-center lg:block"
        style={{
          maskImage: "linear-gradient(to left, black 28%, transparent 72%)",
          WebkitMaskImage: "linear-gradient(to left, black 28%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-3xl space-y-5 sm:space-y-8">
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-line bg-white px-4 py-2 text-sm text-slate-600">
            <span className="tracking-wide text-brand">★★★★★</span>
            <span>4.8 across 151+ reviews</span>
            <span className="text-slate-500">·</span>
            <span>Est. 2019</span>
            <span className="text-slate-500">·</span>
            <span>Pretoria Central</span>
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]">
            24/7 Electrical Contracting, Repairs & <span className="text-brand">Backup Power</span> in Pretoria.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            Reliable domestic, commercial, industrial, and solar electrical solutions. From urgent midnight fault finding to DB board upgrades and COC inspections, we keep your power safe and uninterrupted.
          </p>

          <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand px-7 py-4 text-base font-bold text-ink shadow-sm transition hover:bg-brand-hover"
            >
              <PhoneIcon />
              Call / WhatsApp 24/7
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-navy transition hover:bg-slate-50"
            >
              Request a Quote
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ onRequest }) {
  const [filter, setFilter] = useState("all");
  const visible = services.filter((service) => filter === "all" || service.id === filter);

  return (
    <section id="services" className="border-y border-line bg-mist pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-brand">Services</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Electrical & Backup Power Solutions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Electrical contracting for homes, businesses, and industrial sites across Pretoria. Equipment supply, plumbing, and painting can be included on a project.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap gap-2.5">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={
                  active
                    ? "rounded-full bg-brand px-4 py-2 text-sm font-semibold text-ink"
                    : "rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-slate-600"
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {visible.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-white p-8 shadow-[0_10px_28px_rgba(0,64,126,0.16)] sm:p-10"
            >
              <div>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <ServiceIcon id={service.id} />
                </div>
                <h3 className="mb-3 font-display text-xl font-bold text-navy sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {service.summary}
                </p>
                <ul className="mb-8 space-y-2.5 text-sm text-slate-600">
                  {service.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onRequest(service.formValue, service.emergency)}
                className="inline-flex items-center gap-2 text-left text-sm font-semibold text-brand transition hover:text-brand-hover"
              >
                {service.action} <span>→</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-wash py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">About & Credentials</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
            Accountable Electrical Contracting in Pretoria Central Since 2019.
          </h2>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Founded on <strong className="font-semibold text-navy">16 May 2019</strong> and led by Managing Director{" "}
            <strong className="font-semibold text-navy">Muswanganyisi Sipho Mpilo</strong>, Riakona Electrical Solutions and Projects provides dependable 24-hour electrical contracting and maintenance across Pretoria and Gauteng.
          </p>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Operating from <strong className="font-semibold text-navy">515 Hollard Place, 323 Jeff Masemola Street, Pretoria Central, 0002</strong>, we serve homeowners, property managers, commercial buildings, and industrial substations with clear communication and compliant workmanship.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-12 lg:grid-cols-4">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="h-40 w-full rounded-2xl object-cover shadow-[0_10px_28px_rgba(0,64,126,0.16)] ring-1 ring-slate-200 sm:h-48"
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { value: "7", mark: "+", label: "Years of Experience" },
    { value: "4.8", mark: "★", label: "Star Rating" },
    { value: "150", mark: "+", label: "Satisfied Customers" },
    { value: "24/7", mark: "", label: "Availability" },
  ];

  return (
    <div className="relative z-10 -my-12 sm:-my-16">
      <div className="bg-navy px-6 py-10 shadow-[0_20px_28px_rgba(0,64,126,0.4)] sm:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                {stat.value}
                {stat.mark && <span className="text-brand"> {stat.mark}</span>}
              </div>
              <div className="mt-2 text-sm text-blue-100/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Reviews() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const maxIndex = Math.max(0, reviews.length - perView);
  const start = Math.min(index, maxIndex);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 768px)");
    function update() {
      setPerView(desktop.matches ? 3 : tablet.matches ? 2 : 1);
    }
    update();
    desktop.addEventListener("change", update);
    tablet.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);

  function step(direction) {
    setIndex((current) => {
      const limit = Math.max(0, reviews.length - perView);
      const next = Math.min(current, limit) + direction;
      if (next > limit) return 0;
      if (next < 0) return limit;
      return next;
    });
  }

  return (
    <section id="reviews" className="border-y border-line bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-brand">Client Feedback</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Trusted Across Pretoria
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-600">
            Rated <span className="font-bold text-navy">4.8 out of 5</span> based on 151+ Google reviews
          </p>
        </div>

        <div className="relative px-14">
          <button
            type="button"
            aria-label="Previous reviews"
            onClick={() => step(-1)}
            className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_28px_rgba(0,64,126,0.28)] transition hover:bg-navy-hover"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            onClick={() => step(1)}
            className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_28px_rgba(0,64,126,0.28)] transition hover:bg-navy-hover"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            className="overflow-hidden px-3 py-8"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent)",
            }}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${start * (100 / perView)}%)` }}
            >
              {reviews.map((review) => (
                <div key={review.href} className="shrink-0 px-3" style={{ width: `${100 / perView}%` }}>
                  <article className="flex h-80 flex-col rounded-2xl border border-line bg-white p-8 shadow-[0_10px_28px_rgba(0,64,126,0.16)]">
                    <p className="review-scroll flex-1 overflow-y-auto text-sm leading-relaxed text-slate-600 sm:text-base">
                      “{review.quote}”
                    </p>
                    <div className="mt-6 shrink-0">
                      <div className="mb-1 text-xs text-brand">★★★★★</div>
                      <a
                        href={review.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-sm font-bold text-navy hover:text-brand"
                      >
                        {review.name}
                      </a>
                      <div className="text-xs text-slate-500">Google review</div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCategoryDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const ignoreClick = useRef(false);
  const listId = useId();
  const selectedIndex = Math.max(
    0,
    services.findIndex((item) => item.formValue === value),
  );

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openMenu(index = selectedIndex) {
    setActiveIndex(index);
    setOpen(true);
  }

  function choose(index) {
    const item = services[index];
    if (!item) return;
    onChange(item.formValue);
    setOpen(false);
  }

  function onButtonKeyDown(event) {
    const count = services.length;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      ignoreClick.current = true;
      if (open) choose(activeIndex);
      else openMenu(selectedIndex);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) openMenu((selectedIndex + 1) % count);
      else setActiveIndex((index) => (index + 1) % count);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openMenu((selectedIndex - 1 + count) % count);
      else setActiveIndex((index) => (index - 1 + count) % count);
      return;
    }

    if (event.key === "Escape") {
      if (!open) return;
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "Tab") setOpen(false);
  }

  function onButtonKeyUp(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    window.setTimeout(() => {
      ignoreClick.current = false;
    }, 0);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label="Service Category"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-option-${activeIndex}` : undefined}
        onClick={() => {
          if (ignoreClick.current) {
            ignoreClick.current = false;
            return;
          }
          if (open) setOpen(false);
          else openMenu(selectedIndex);
        }}
        onKeyDown={onButtonKeyDown}
        onKeyUp={onButtonKeyUp}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-0 bg-slate-100 px-4 py-3.5 text-left text-sm text-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
      >
        <span className="min-w-0 truncate">{value}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-navy transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 7.5 10 12.5 15 7.5" />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Service Category"
          onMouseDown={(event) => event.preventDefault()}
          className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-xl bg-white p-1.5 shadow-[0_16px_40px_rgba(0,64,126,0.16)]"
        >
          {services.map((item, index) => {
            const selected = item.formValue === value;
            const active = index === activeIndex;
            return (
              <li
                key={item.id}
                id={`${listId}-option-${index}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(index)}
                className={`cursor-pointer rounded-lg px-3.5 py-3 text-sm leading-snug ${
                  selected ? "bg-navy text-white" : active ? "bg-[#e7f2fb] text-navy" : "text-navy hover:bg-[#e7f2fb]"
                }`}
              >
                {item.formValue}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function Contact({ request }) {
  const [urgency, setUrgency] = useState(EMERGENCY);
  const [service, setService] = useState(services[0].formValue);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [details, setDetails] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (!request) return;
    setService(request.service);
    setUrgency(request.emergency ? EMERGENCY : PLANNED);
    setSent(null);
  }, [request]);

  async function onSubmit(event) {
    event.preventDefault();
    setSending(true);

    const ref = `RK-PTA-${Math.floor(1000 + Math.random() * 9000)}`;
    const message = [
      `Hi Riakona Electrical (${ref}):`,
      `• Priority: ${urgency}`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Area: ${suburb}`,
      `• Service: ${service}`,
      `• Details: ${details}`,
    ].join("\n");

    let emailed = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${formEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Riakona request ${ref}: ${service}`,
          _template: "table",
          _captcha: "false",
          name,
          phone,
          suburb,
          service,
          urgency,
          details,
        }),
      });
      emailed = response.ok;
    } catch {
      emailed = false;
    }

    setSent({
      ref,
      urgency,
      name,
      phone,
      suburb,
      service,
      emailed,
      whatsapp: `https://wa.me/27793918482?text=${encodeURIComponent(message)}`,
    });
    setSending(false);
  }

  function reset() {
    setSent(null);
    setName("");
    setPhone("");
    setSuburb("");
    setDetails("");
    setUrgency(EMERGENCY);
    setService(services[0].formValue);
  }

  const fieldClass =
    "w-full rounded-lg border-0 bg-slate-100 px-4 py-3.5 text-sm text-navy placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand";

  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Request a Quote or Dispatch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Send the job details to the office, and open WhatsApp with the same message if you want a faster reply.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.8fr] lg:gap-8">
          <div>
            {sent ? (
              <div className="flex h-full flex-col justify-center space-y-4 rounded-2xl bg-slate-100 p-8">
                <div className="text-xs font-semibold text-emerald-700">
                  Reference: {sent.ref} · {sent.urgency}
                </div>
                <h3 className="font-display text-lg font-bold text-navy">Request logged</h3>
                <p className="text-sm leading-relaxed text-slate-700">
                  Thank you, {sent.name}. Your request for {sent.service} in {sent.suburb} is ready.
                  We will use {sent.phone}.{" "}
                  {sent.emailed
                    ? "A copy was emailed to the office."
                    : "Email delivery did not go through, so send the WhatsApp message as well."}
                </p>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    href={sent.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-500"
                  >
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Choice
                    checked={urgency === EMERGENCY}
                    onChange={() => setUrgency(EMERGENCY)}
                    title="24/7 Emergency Callout"
                    text="Urgent power fault or outage"
                  />
                  <Choice
                    checked={urgency === PLANNED}
                    onChange={() => setUrgency(PLANNED)}
                    title="Planned Quote / Project"
                    text="Installations, solar, or COC"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Full Name *</span>
                    <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Full Name *" className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className="sr-only">Phone / WhatsApp *</span>
                    <input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone / WhatsApp *" className={fieldClass} />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ServiceCategoryDropdown value={service} onChange={setService} />
                  <label className="block">
                    <span className="sr-only">Suburb / Area *</span>
                    <input required value={suburb} onChange={(event) => setSuburb(event.target.value)} placeholder="Suburb / Area *" className={fieldClass} />
                  </label>
                </div>

                <label className="block">
                  <span className="sr-only">Project or Fault Details *</span>
                  <textarea
                    required
                    rows={6}
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="Project or Fault Details *"
                    className={fieldClass}
                  />
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-3 disabled:opacity-60"
                >
                  <span className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ink transition hover:bg-brand-hover">
                    {sending ? "Sending..." : "Send Request"}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </form>
            )}
          </div>

          <aside className="rounded-2xl bg-navy p-7 text-white sm:p-8">
            <div className="space-y-7">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Address</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  515 Hollard Place, 323 Jeff Masemola Street,
                  <br />
                  Pretoria Central, 0002
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Contact</h3>
                <p className="mt-2 space-y-1 text-sm leading-relaxed">
                  <a href={phoneHref} className="block text-white hover:text-brand">Phone: {phoneDisplay}</a>
                  <a href={landlineHref} className="block text-white hover:text-brand">Office: {landlineDisplay}</a>
                  <a href={`mailto:${publicEmail}`} className="block break-all text-white hover:text-brand">Email: {publicEmail}</a>
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Open Time</h3>
                <p className="mt-2 text-sm text-blue-100">Open 24 hours, Monday – Sunday</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Stay Connected</h3>
                <div className="mt-3 flex gap-3">
                  <a
                    href="https://www.facebook.com/p/Riakona-Electrical-Solutions-and-Projects-100063562690081/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-ink transition hover:bg-brand-hover"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-ink transition hover:bg-brand-hover"
                  >
                    <WhatsAppIcon />
                  </a>
                  <a
                    href="https://b2bhint.com/en/company/za/riakona-electrical-solutions-and-projects--K2019234234"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="B2BHint"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-ink transition hover:bg-brand-hover"
                  >
                    B2B
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
          <iframe
            title="Map of 515 Hollard Place, Pretoria Central"
            src="https://maps.google.com/maps?q=515%20Hollard%20Place%2C%20323%20Jeff%20Masemola%20Street%2C%20Pretoria%20Central&z=16&output=embed"
            className="h-72 w-full grayscale sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Choice({ checked, onChange, title, text }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name="urgency" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="block rounded-lg bg-slate-100 px-4 py-3 transition peer-checked:bg-[#c5d8ee] peer-checked:ring-2 peer-checked:ring-brand">
        <span className="block text-sm font-bold text-navy">{title}</span>
        <span className="mt-0.5 block text-xs text-slate-500">{text}</span>
      </span>
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-[#041428] pb-24 text-white lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.7fr_1.15fr] lg:items-start lg:gap-10">
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <span className="keep-light flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <img src={asset("logo.png")} alt="" className="h-10 w-10 object-contain" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight">RIAKONA</span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-blue-100/75">
            Dependable 24-hour electrical contracting and maintenance across Pretoria and Gauteng.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/p/Riakona-Electrical-Solutions-and-Projects-100063562690081/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-ink transition hover:bg-brand-hover"
            >
              <FacebookIcon />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-ink transition hover:bg-brand-hover"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold">Quick Links</h2>
          <span className="mt-3 block h-0.5 w-10 bg-brand" />
          <ul className="mt-6 space-y-3 text-sm text-blue-100/80">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <FooterCard
            href={phoneHref}
            icon={<PhoneIcon />}
            title={phoneDisplay}
            label="Call / WhatsApp 24/7"
          />
          <FooterCard
            href={`mailto:${publicEmail}`}
            tone="brand"
            icon={<MailIcon />}
            title={publicEmail}
            label="Drop Us a Line"
          />
          <FooterCard
            icon={<PinIcon />}
            title="515 Hollard Place"
            label="323 Jeff Masemola Street, Pretoria Central"
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Riakona Electrical Solutions and Projects · Reg: K2019234234</p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCard({ href, tone = "navy", icon, title, label }) {
  const className = `flex items-center gap-4 rounded-md px-5 py-4 ${
    tone === "brand" ? "bg-brand text-ink" : "bg-navy text-white"
  }`;
  const bubble = tone === "brand" ? "bg-[#06284a] text-white" : "bg-brand text-ink";
  const body = (
    <>
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${bubble}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block text-sm font-bold leading-snug break-words">{title}</span>
        <span className={`mt-0.5 block text-xs ${tone === "brand" ? "text-ink/75" : "text-blue-100/75"}`}>{label}</span>
      </span>
    </>
  );
  if (!href) return <div className={className}>{body}</div>;
  return (
    <a href={href} className={`${className} transition hover:brightness-110`}>
      {body}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.2v-9.7h2.2l.4-2.8h-2.3z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 3C7.6 3 4 6.5 4 10.84c0 1.38.37 2.72 1.08 3.9L4 21l6.42-1.04A8.1 8.1 0 0012.04 20.7c4.44 0 8.04-3.5 8.04-7.84C20.08 6.5 16.48 3 12.04 3zm4.66 11.12c-.2.55-1.15 1.05-1.6 1.08-.41.04-.93.18-3.2-.68-2.7-1.02-4.42-3.64-4.56-3.81-.13-.17-1.08-1.4-1.08-2.67 0-1.27.68-1.9.92-2.16.24-.26.53-.32.7-.32h.5c.16 0 .38-.06.6.46.22.54.76 1.86.82 2 .07.13.11.29.02.46-.09.17-.14.28-.27.43-.13.15-.28.34-.4.45-.13.13-.27.27-.12.52.15.26.67 1.08 1.44 1.75 1 .86 1.8 1.13 2.06 1.26.26.13.41.11.56-.07.15-.17.64-.73.81-.98.17-.26.34-.21.57-.13.23.09 1.46.67 1.71.8.25.13.41.19.47.3.06.1.06.61-.14 1.16z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:bg-navy-hover bottom-24 lg:bottom-6 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a href={phoneHref} className="rounded-full bg-brand py-2.5 text-center text-xs font-bold text-ink">
          Call 24/7
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-emerald-600 py-2.5 text-center text-xs font-bold text-white"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 14.5A8.5 8.5 0 1111.5 3a7 7 0 009.5 11.5z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function ServiceIcon({ id }) {
  const common = { className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 2, viewBox: "0 0 24 24", "aria-hidden": true };
  if (id === "emergency") {
    return (
      <svg {...common}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }
  if (id === "installations") {
    return (
      <svg {...common}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    );
  }
  if (id === "backup") {
    return (
      <svg {...common}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function App() {
  const [request, setRequest] = useState(null);

  function onRequest(service, emergency) {
    setRequest({ service, emergency, id: Date.now() });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="bg-wash font-sans text-slate-800 antialiased selection:bg-brand selection:text-ink">
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <StatsBar />
        <Services onRequest={onRequest} />
        <About />
        <Reviews />
        <Contact request={request} />
      </main>
      <Footer />
      <ScrollTop />
      <MobileBar />
    </div>
  );
}
