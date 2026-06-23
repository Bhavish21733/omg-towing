import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  CarFront,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Fuel,
  Gauge,
  MapPinned,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
  X,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import logoAsset from "@/assets/omg-towing-logo.png.asset.json";
import heroTruckAsset from "@/assets/omg-towing-black-truck.png.asset.json";
import rvTransportAsset from "@/assets/omg-towing-rv-flatbed.png.asset.json";
import classicCarAsset from "@/assets/omg-towing-classic-car.png.asset.json";
import bmwTransportAsset from "@/assets/omg-towing-bmw-transport.png.asset.json";

type Service = {
  title: string;
  description: string;
  image: string;
  icon: typeof Truck;
  accent: string;
};

type Review = {
  name: string;
  quote: string;
  tag: string;
};

const PHONE_DISPLAY = "+1 425-367-2152";
const PHONE_HREF = "tel:+14253672152";
const QUOTE_EMAIL = "mailto:info@omgtowingeverett.com?subject=OMG%20Towing%20Quote%20Request";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=11406+Airport+Rd,+Everett,+WA+98204&z=14&output=embed";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=11406+Airport+Rd,+Everett,+WA+98204";

const services: Service[] = [
  {
    title: "Emergency Towing",
    description: "Immediate dispatch for breakdowns, stalled vehicles, and urgent roadside situations across Everett.",
    image: heroTruckAsset.url,
    icon: Truck,
    accent: "24/7 dispatch",
  },
  {
    title: "Flatbed Towing",
    description: "Secure flatbed transport for luxury cars, EVs, all-wheel-drive vehicles, and low-clearance models.",
    image: bmwTransportAsset.url,
    icon: CarFront,
    accent: "Premium handling",
  },
  {
    title: "Accident Recovery",
    description: "Calm, professional recovery with vehicle stabilization and safe transport from collision scenes.",
    image: classicCarAsset.url,
    icon: ShieldCheck,
    accent: "Scene-safe recovery",
  },
  {
    title: "Roadside Assistance",
    description: "Battery jumps, lockouts, tire changes, and fuel delivery when you need help without a tow.",
    image: heroTruckAsset.url,
    icon: Wrench,
    accent: "Rapid response",
  },
  {
    title: "Vehicle Transport",
    description: "Planned vehicle moves for private owners, dealership transfers, and specialty transport requests.",
    image: rvTransportAsset.url,
    icon: Gauge,
    accent: "Long-distance ready",
  },
  {
    title: "Heavy Duty Towing",
    description: "Capability-focused towing support for larger vehicles, equipment, and high-demand recovery jobs.",
    image: rvTransportAsset.url,
    icon: Truck,
    accent: "Equipment-backed",
  },
  {
    title: "Motorcycle Towing",
    description: "Careful loading and strapped transport for motorcycles, scooters, and specialty bikes.",
    image: bmwTransportAsset.url,
    icon: CarFront,
    accent: "Damage-conscious",
  },
  {
    title: "Winch Outs",
    description: "Mud, shoulder, ditch, and weather-related recovery performed with controlled extraction methods.",
    image: heroTruckAsset.url,
    icon: ShieldCheck,
    accent: "Recovery precision",
  },
  {
    title: "Battery Jump Starts",
    description: "Quick jump services to get you moving again without waiting for a full tow when possible.",
    image: classicCarAsset.url,
    icon: BatteryCharging,
    accent: "On-site assist",
  },
  {
    title: "Lockout Service",
    description: "Fast entry assistance for locked vehicles with a priority on non-damaging access methods.",
    image: bmwTransportAsset.url,
    icon: ShieldCheck,
    accent: "Non-damage entry",
  },
  {
    title: "Fuel Delivery",
    description: "Emergency fuel drop-offs so you can get back on the road without the stress of being stranded.",
    image: classicCarAsset.url,
    icon: Fuel,
    accent: "Roadside relief",
  },
  {
    title: "Tire Changes",
    description: "Wheel swaps and roadside tire assistance when a flat stops your trip unexpectedly.",
    image: rvTransportAsset.url,
    icon: Wrench,
    accent: "Travel-saving help",
  },
];

const galleryImages = [
  {
    src: heroTruckAsset.url,
    alt: "Black OMG Towing truck ready for roadside emergency response in Everett",
    caption: "Emergency towing response",
    size: "lg",
  },
  {
    src: rvTransportAsset.url,
    alt: "OMG Towing flatbed transporting an RV through a forest road",
    caption: "Flatbed RV transport",
    size: "md",
  },
  {
    src: classicCarAsset.url,
    alt: "OMG Towing moving a classic car on a flatbed truck",
    caption: "Classic vehicle handling",
    size: "md",
  },
  {
    src: bmwTransportAsset.url,
    alt: "OMG Towing transporting a white BMW SUV in Everett",
    caption: "Luxury vehicle transport",
    size: "lg",
  },
];

const stats = [
  { value: "24/7", label: "Live dispatch" },
  { value: "10+", label: "Core service areas" },
  { value: "< 30", label: "Minute rapid-response target" },
  { value: "5-Star", label: "Service-first reputation" },
];

const serviceAreas = [
  "Everett",
  "Mukilteo",
  "Lynnwood",
  "Bothell",
  "Edmonds",
  "Mill Creek",
  "Marysville",
  "Snohomish",
  "Lake Stevens",
  "Arlington",
];

const reviews: Review[] = [
  {
    name: "Michael R.",
    quote:
      "Fast, respectful, and incredibly professional. They handled my vehicle like it was a high-end delivery, not just a tow.",
    tag: "Emergency towing",
  },
  {
    name: "Sandra T.",
    quote:
      "The driver arrived quickly, explained everything clearly, and got my car loaded without any stress. Excellent service.",
    tag: "Roadside assistance",
  },
  {
    name: "David L.",
    quote:
      "Needed careful transport for a vehicle I really care about. OMG Towing delivered exactly the kind of premium handling I wanted.",
    tag: "Vehicle transport",
  },
];

const faqs = [
  {
    question: "Do you offer 24/7 towing?",
    answer:
      "Yes. OMG Towing operates 24/7 for emergency towing, roadside help, and urgent vehicle transport throughout the Everett area.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Everett, Mukilteo, Lynnwood, Bothell, Edmonds, Mill Creek, Marysville, Snohomish, Lake Stevens, and Arlington.",
  },
  {
    question: "How quickly can you arrive?",
    answer:
      "Arrival times vary by traffic, weather, and current call volume, but fast dispatch and quick communication are core to our response process.",
  },
  {
    question: "Do you offer roadside assistance?",
    answer:
      "Yes. We provide jump starts, lockout service, fuel delivery, and tire-change support when a tow is not immediately required.",
  },
  {
    question: "Do you tow motorcycles?",
    answer:
      "Yes. We provide careful motorcycle towing with secure loading and transport practices designed to protect your vehicle.",
  },
  {
    question: "Do you provide vehicle transport?",
    answer:
      "Yes. We handle local and scheduled vehicle transport for private vehicles, specialty cars, and larger transport jobs when requested.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "OMG Towing",
  image: [logoAsset.url, heroTruckAsset.url, rvTransportAsset.url],
  telephone: "+1 425-367-2152",
  address: {
    "@type": "PostalAddress",
    streetAddress: "11406 Airport Rd",
    addressLocality: "Everett",
    addressRegion: "WA",
    postalCode: "98204",
    addressCountry: "US",
  },
  areaServed: serviceAreas,
  url: "/",
  openingHours: "Mo-Su 00:00-23:59",
  description:
    "Everett towing service offering 24/7 emergency towing, flatbed towing, roadside assistance, accident recovery, and vehicle transport.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Everett Towing Service | OMG Towing" },
      {
        name: "description",
        content:
          "OMG Towing delivers 24/7 Everett towing service, flatbed transport, roadside assistance, and emergency recovery with fast dispatch and premium care.",
      },
      { property: "og:title", content: "Everett Towing Service | OMG Towing" },
      {
        property: "og:description",
        content:
          "24/7 emergency towing, roadside assistance, flatbed towing, and vehicle transport in Everett, WA.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroTruckAsset.url },
      { name: "twitter:title", content: "Everett Towing Service | OMG Towing" },
      {
        name: "twitter:description",
        content:
          "Fast response towing in Everett, WA with premium vehicle handling and 24/7 dispatch.",
      },
      { name: "twitter:image", content: heroTruckAsset.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeService, setActiveService] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [formValues, setFormValues] = useState({
    fullName: "",
    phone: "",
    email: "",
    vehicleType: "",
    serviceNeeded: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeServiceData = services[activeService];

  const quoteHref = useMemo(() => {
    const params = new URLSearchParams({
      subject: `Quote Request - ${formValues.serviceNeeded || "OMG Towing"}`,
      body: [
        `Name: ${formValues.fullName || ""}`,
        `Phone: ${formValues.phone || ""}`,
        `Email: ${formValues.email || ""}`,
        `Vehicle Type: ${formValues.vehicleType || ""}`,
        `Service Needed: ${formValues.serviceNeeded || ""}`,
        `Message: ${formValues.message || ""}`,
      ].join("\n"),
    });

    return `mailto:info@omgtowingeverett.com?${params.toString()}`;
  }, [formValues]);

  useEffect(() => {
    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 12) {
        setShowExitIntent(true);
      }
    };

    const seen = window.sessionStorage.getItem("omg-exit-intent");
    if (!seen) {
      window.addEventListener("mouseout", onMouseLeave);
    }

    return () => window.removeEventListener("mouseout", onMouseLeave);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((current) => (current === null ? 0 : (current + 1) % galleryImages.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null ? 0 : (current - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!formValues.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!formValues.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (formValues.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formValues.serviceNeeded.trim()) nextErrors.serviceNeeded = "Please tell us what service you need.";
    if (!formValues.message.trim()) nextErrors.message = "Please add a few details about the situation.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    window.location.href = quoteHref;
  };

  const closeExitIntent = () => {
    window.sessionStorage.setItem("omg-exit-intent", "true");
    setShowExitIntent(false);
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-28 bg-[radial-gradient(circle_at_top,theme(colors.primary/.25),transparent_70%)] blur-3xl" />

      <a
        href={PHONE_HREF}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-border/60 bg-call-button px-5 py-3 text-sm font-semibold text-primary-foreground shadow-call transition-transform duration-300 hover:-translate-y-0.5 sm:hidden"
        aria-label="Call OMG Towing now"
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>

      <a
        href={PHONE_HREF}
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-border/50 bg-floating-panel px-3 py-5 text-xs font-semibold uppercase tracking-[0.26em] text-foreground shadow-floating lg:flex"
        aria-label="Sticky call button"
      >
        <Phone className="h-4 w-4" />
        {PHONE_DISPLAY}
      </a>

      <main className="relative overflow-x-clip bg-background text-foreground">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 bg-hero-grid opacity-80" />
          <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_70%_10%,theme(colors.primary/.24),transparent_30%),radial-gradient(circle_at_30%_25%,theme(colors.secondary-foreground/.14),transparent_22%)]" />

          <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
            <Link to="/" className="inline-flex items-center gap-4" aria-label="OMG Towing home">
              <img src={logoAsset.url} alt="OMG Towing Everett logo" className="h-14 w-14 rounded-[1.15rem] object-cover shadow-logo" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Everett, WA</p>
                <p className="text-lg font-semibold text-foreground">OMG Towing</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex">
              <a href="#services" className="transition-colors hover:text-foreground">Services</a>
              <a href="#gallery" className="transition-colors hover:text-foreground">Gallery</a>
              <a href="#coverage" className="transition-colors hover:text-foreground">Coverage</a>
              <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <Button variant="glass" size="pill" asChild>
                <a href={QUOTE_EMAIL}>Get Free Quote</a>
              </Button>
              <Button variant="hero" size="pill" asChild>
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </Button>
            </div>
          </header>

          <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 px-5 pb-16 pt-4 sm:px-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:px-10 lg:pb-24 lg:pt-8">
            <div className="flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/50 bg-floating-panel px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground shadow-soft-panel backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_20px_theme(colors.primary)]" />
                Everett Towing Service
              </div>

              <h1 className="mt-6 max-w-3xl text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.3rem] xl:leading-[0.95]">
                24/7 Emergency Towing Services in Everett
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Fast Response. Reliable Service. Professional Towing Anytime.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button variant="hero" size="hero" asChild>
                  <a href={PHONE_HREF}>
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </Button>
                <Button variant="glass" size="hero" asChild>
                  <a href="#contact">
                    Get Free Quote
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0 rounded-3xl border border-border/50 bg-panel px-5 py-5 shadow-glass-card backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">Direct dispatch line</p>
                  <a href={PHONE_HREF} className="mt-2 block truncate text-2xl font-semibold text-foreground sm:text-3xl">
                    {PHONE_DISPLAY}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:w-[15rem]">
                  {[
                    "24/7 Available",
                    "Fast Response",
                    "Licensed & Insured",
                    "Top Rated",
                  ].map((badge) => (
                    <div
                      key={badge}
                      className="rounded-2xl border border-border/50 bg-floating-panel px-3 py-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-foreground shadow-badge backdrop-blur-xl"
                    >
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative min-h-[38rem] lg:min-h-[44rem]">
              <div className="absolute left-[6%] top-[6%] w-[54%] overflow-hidden rounded-[2.1rem] border border-border/50 bg-panel shadow-image-stack backdrop-blur-2xl">
                <img
                  src={heroTruckAsset.url}
                  alt="OMG Towing black truck ready for emergency dispatch"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute right-[2%] top-[18%] w-[44%] overflow-hidden rounded-[1.8rem] border border-border/50 bg-panel shadow-image-stack-2 backdrop-blur-2xl">
                <img
                  src={bmwTransportAsset.url}
                  alt="OMG Towing transporting a white BMW SUV on a flatbed"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-[7%] left-[12%] w-[66%] overflow-hidden rounded-[2rem] border border-border/50 bg-panel shadow-image-stack-3 backdrop-blur-2xl">
                <img
                  src={rvTransportAsset.url}
                  alt="OMG Towing moving an RV on a flatbed truck"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-[30%] right-[0%] rounded-[1.6rem] border border-border/50 bg-floating-panel px-5 py-4 shadow-floating backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.32em] text-muted-foreground">Response model</p>
                <p className="mt-1 text-2xl font-semibold text-foreground">Fast dispatch</p>
                <p className="mt-2 max-w-[12rem] text-sm leading-6 text-muted-foreground">
                  Premium handling for breakdowns, transport requests, and urgent roadside situations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Services showcase</p>
              <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
                A high-touch towing experience built for urgent moments.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">
              Every service lane is designed to feel deliberate, responsive, and professionally handled—from roadside rescue to scheduled transport.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="overflow-x-auto pb-2">
              <div className="flex min-w-max gap-4 pr-4 lg:grid lg:min-w-0 lg:grid-cols-3 xl:grid-cols-4">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  const isActive = index === activeService;
                  return (
                    <button
                      type="button"
                      key={service.title}
                      onMouseEnter={() => setActiveService(index)}
                      onFocus={() => setActiveService(index)}
                      onClick={() => setActiveService(index)}
                      className={`group relative flex h-[18.5rem] w-[18rem] cursor-pointer flex-col justify-end overflow-hidden rounded-[2rem] border p-5 text-left shadow-service transition-all duration-500 lg:w-auto ${
                        isActive
                          ? "border-primary/60 bg-panel-hover lg:col-span-2"
                          : "border-border/45 bg-panel"
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                          isActive ? "scale-105" : "scale-100 group-hover:scale-105"
                        }`}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_10%,theme(colors.background/.88)_68%)]" />
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-floating-panel px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground backdrop-blur-xl">
                          <Icon className="h-4 w-4 text-primary" />
                          {service.accent}
                        </div>
                        <h3 className="mt-4 text-2xl font-semibold text-foreground">{service.title}</h3>
                        <p className={`mt-3 max-w-[20rem] text-sm leading-7 text-muted-foreground ${
                          isActive ? "opacity-100" : "opacity-80"
                        }`}>
                          {service.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-panel p-6 shadow-premium-card backdrop-blur-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,theme(colors.primary/.18),transparent_28%)]" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">Highlighted service</p>
                <h3 className="mt-3 text-3xl font-semibold text-foreground">{activeServiceData.title}</h3>
                <p className="mt-4 max-w-lg text-base leading-8 text-muted-foreground">{activeServiceData.description}</p>
                <div className="mt-8 overflow-hidden rounded-[1.7rem] border border-border/50 shadow-inner-image">
                  <img
                    src={activeServiceData.image}
                    alt={activeServiceData.title}
                    className="h-[22rem] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="hero" size="pill" asChild>
                    <a href={PHONE_HREF}>Dispatch This Service</a>
                  </Button>
                  <Button variant="glass" size="pill" asChild>
                    <a href="#contact">Get Estimate</a>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-border/50 bg-panel p-7 shadow-premium-card backdrop-blur-xl sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,theme(colors.primary/.18),transparent_24%)]" />
              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Trust section</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Premium operations. Fast response. Modern recovery standards.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
                  OMG Towing is positioned like a premium field-response operation—clear communication, disciplined dispatch, and careful handling from pickup to drop-off.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "24/7 Service",
                    "Fast Response",
                    "Professional Operators",
                    "Modern Equipment",
                    "Safe Vehicle Handling",
                    "Affordable Rates",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-border/40 bg-floating-panel px-4 py-4 text-sm text-foreground backdrop-blur-xl">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`relative overflow-hidden rounded-[2rem] border border-border/50 bg-panel p-6 shadow-dashboard backdrop-blur-xl ${
                    index === 0 ? "sm:translate-y-8" : ""
                  } ${index === 3 ? "sm:-translate-y-8" : ""}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,theme(colors.primary/.12),transparent_26%)]" />
                  <div className="relative">
                    <p className="text-4xl font-semibold text-foreground sm:text-5xl">{stat.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.28em] text-muted-foreground">{stat.label}</p>
                    <div className="mt-8 h-2 rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${72 + index * 7}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Real work gallery</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Documented transport, recovery, and towing work from the field.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">
              Built from real OMG Towing images only—presented with cinematic framing, hover zoom, lightbox viewing, and staggered composition.
            </p>
          </div>

          <div className="mt-12 grid auto-rows-[14rem] gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryImages.map((image, index) => (
              <button
                type="button"
                key={image.caption}
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden rounded-[2rem] border border-border/45 bg-panel text-left shadow-gallery transition-transform duration-500 hover:-translate-y-1 ${
                  image.size === "lg" ? "md:row-span-2" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,theme(colors.background/.92)_88%)]" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">OMG Towing</p>
                    <p className="mt-2 text-lg font-semibold text-foreground">{image.caption}</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/50 bg-floating-panel text-foreground backdrop-blur-xl">
                    <ChevronRight className="h-5 w-5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="coverage" className="relative overflow-hidden bg-surface-strong py-20 lg:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,theme(colors.primary/.22),transparent_24%)]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Service areas</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Everett-centered coverage with a map-inspired premium layout.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
                  From core Everett dispatches to nearby city coverage, OMG Towing serves urgent and scheduled calls with local reach and enterprise-level professionalism.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[2.2rem] border border-border/50 bg-panel p-6 shadow-map-panel backdrop-blur-2xl sm:p-8">
                <div className="absolute inset-0 bg-map-grid opacity-80" />
                <div className="relative grid gap-4 sm:grid-cols-2">
                  {serviceAreas.map((area, index) => (
                    <div
                      key={area}
                      className="flex items-center gap-3 rounded-2xl border border-border/40 bg-floating-panel px-4 py-4 shadow-location backdrop-blur-xl"
                    >
                      <span
                        className="relative inline-flex h-4 w-4 shrink-0 rounded-full bg-primary"
                        style={{ animationDelay: `${index * 110}ms` }}
                      >
                        <span className="absolute inset-0 animate-ping rounded-full bg-primary/45" />
                      </span>
                      <span className="text-sm font-medium text-foreground">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="rounded-[2.2rem] border border-border/45 bg-panel px-6 py-8 shadow-premium-card backdrop-blur-xl sm:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Why OMG Towing</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Built like a premium service brand, not a generic tow site.</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                { title: "24/7 Availability", icon: Clock3 },
                { title: "Professional Drivers", icon: ShieldCheck },
                { title: "Fast Dispatch", icon: Gauge },
                { title: "Affordable Pricing", icon: Star },
                { title: "Modern Equipment", icon: Truck },
                { title: "Customer First Service", icon: HeartIcon },
                { title: "Licensed & Insured", icon: CheckCircle2 },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[1.8rem] border border-border/45 bg-panel p-5 shadow-feature-tile backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border/40 bg-floating-panel text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-reviews-band py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Reviews</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Trust built on calm communication and reliable execution.
                </h2>
                <div className="mt-8 rounded-[2rem] border border-border/45 bg-panel p-6 shadow-premium-card backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-primary">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg font-semibold text-foreground">5.0 overall rating</p>
                  </div>
                  <p className="mt-4 text-base leading-8 text-muted-foreground">
                    Premium response, careful loading, and customer-first professionalism are the signals people remember after the vehicle is delivered safely.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {reviews.map((review, index) => (
                  <article
                    key={review.name}
                    className={`rounded-[2rem] border border-border/45 bg-panel p-6 shadow-review-card backdrop-blur-xl ${
                      index === 1 ? "md:translate-y-8" : ""
                    } ${index === 2 ? "xl:-translate-y-8" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{review.tag}</p>
                      <div className="flex items-center gap-1 text-primary">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Star key={starIndex} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 text-base leading-8 text-foreground">“{review.quote}”</p>
                    <p className="mt-6 text-sm font-medium text-muted-foreground">{review.name}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-[2.6rem] border border-primary/35 bg-cta-band px-6 py-10 shadow-cta sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,theme(colors.primary-foreground/.18),transparent_22%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary-foreground/78">Emergency CTA</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl">
                  Need Immediate Help?
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-primary-foreground/82">
                  Our Tow Truck Can Be On The Way Within Minutes.
                </p>
              </div>
              <Button variant="heroInverse" size="hero" asChild>
                <a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">FAQ</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Clear answers for urgent towing decisions.
              </h2>
            </div>
            <div className="rounded-[2rem] border border-border/45 bg-panel px-6 py-3 shadow-premium-card backdrop-blur-xl sm:px-8">
              <Accordion type="single" collapsible>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question} className="border-border/40">
                    <AccordionTrigger className="py-6 text-left text-lg font-semibold text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-base leading-8 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)]">
            <div className="rounded-[2.2rem] border border-border/45 bg-panel px-6 py-8 shadow-premium-card backdrop-blur-xl sm:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Contact & quote</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Send the details and we’ll move fast.
              </h2>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full Name" name="fullName" value={formValues.fullName} onChange={handleInputChange} error={errors.fullName} />
                  <Field label="Phone Number" name="phone" value={formValues.phone} onChange={handleInputChange} error={errors.phone} />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Email" name="email" type="email" value={formValues.email} onChange={handleInputChange} error={errors.email} />
                  <Field label="Vehicle Type" name="vehicleType" value={formValues.vehicleType} onChange={handleInputChange} />
                </div>
                <Field label="Service Needed" name="serviceNeeded" value={formValues.serviceNeeded} onChange={handleInputChange} error={errors.serviceNeeded} />
                <Field label="Message" name="message" multiline value={formValues.message} onChange={handleInputChange} error={errors.message} />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button variant="hero" size="hero" type="submit">
                    Get Free Quote
                  </Button>
                  <Button variant="glass" size="hero" asChild>
                    <a href={PHONE_HREF}>Call Now</a>
                  </Button>
                </div>
                {submitted ? (
                  <p className="text-sm leading-7 text-muted-foreground">
                    Your message is ready in your email app—send it and we’ll have your towing request details immediately.
                  </p>
                ) : null}
              </form>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[2.2rem] border border-border/45 bg-panel p-6 shadow-premium-card backdrop-blur-xl sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Business information</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <InfoBlock icon={MapPinned} title="Address" body="11406 Airport Rd\nEverett, WA 98204" />
                  <InfoBlock icon={Phone} title="Phone" body={PHONE_DISPLAY} href={PHONE_HREF} />
                  <InfoBlock icon={Clock3} title="Business Hours" body="24 hours a day\n7 days a week" />
                  <InfoBlock icon={ChevronRight} title="Directions" body="Open turn-by-turn navigation" href={DIRECTIONS_URL} />
                </div>
              </div>

              <div className="overflow-hidden rounded-[2.2rem] border border-border/45 bg-panel shadow-map-panel backdrop-blur-xl">
                <iframe
                  title="OMG Towing location map"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[24rem] w-full border-0"
                />
                <div className="flex flex-col gap-4 border-t border-border/45 px-6 py-5 sm:flex-row">
                  <Button variant="hero" size="pill" asChild>
                    <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                      Get Directions
                    </a>
                  </Button>
                  <Button variant="glass" size="pill" asChild>
                    <a href={PHONE_HREF}>Call Now</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/45 bg-background/92 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 OMG Towing — Everett Towing Service</p>
          <div className="flex flex-wrap gap-5">
            <a href={PHONE_HREF} className="transition-colors hover:text-foreground">{PHONE_DISPLAY}</a>
            <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">Directions</a>
            <a href="#contact" className="transition-colors hover:text-foreground">Get Quote</a>
          </div>
        </div>
      </footer>

      {lightboxIndex !== null ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 px-4 backdrop-blur-xl" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute right-6 top-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="flex items-center justify-between px-6 py-4 text-sm text-white/80">
              <span>{galleryImages[lightboxIndex].caption}</span>
              <span>
                {lightboxIndex + 1} / {galleryImages.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}

      {showExitIntent ? (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/70 px-4 backdrop-blur-lg">
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-border/45 bg-panel p-8 shadow-premium-card backdrop-blur-2xl">
            <button
              type="button"
              onClick={closeExitIntent}
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/40 bg-floating-panel text-foreground"
              aria-label="Close emergency popup"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-primary">Need immediate help?</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">Don’t leave stranded.</h3>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Call now for rapid Everett dispatch, roadside support, or a fast quote on your towing request.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button variant="hero" size="hero" asChild>
                <a href={PHONE_HREF} onClick={closeExitIntent}>
                  <Phone className="h-5 w-5" />
                  Call {PHONE_DISPLAY}
                </a>
              </Button>
              <Button variant="glass" size="hero" onClick={closeExitIntent} asChild>
                <a href="#contact">Get Free Quote</a>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  multiline = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </Label>
      {multiline ? (
        <Textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="min-h-[10rem] rounded-[1.35rem] border-border/45 bg-field px-4 py-4 text-base text-foreground shadow-input-field placeholder:text-muted-foreground/80 focus-visible:ring-primary"
        />
      ) : (
        <Input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="h-14 rounded-[1.35rem] border-border/45 bg-field px-4 text-base text-foreground shadow-input-field placeholder:text-muted-foreground/80 focus-visible:ring-primary"
        />
      )}
      {error ? <p className="text-sm text-primary">{error}</p> : null}
    </div>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  body,
  href,
}: {
  icon: typeof Phone;
  title: string;
  body: string;
  href?: string;
}) {
  const content = (
    <div className="rounded-[1.6rem] border border-border/40 bg-floating-panel px-4 py-5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-0.5">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border/40 bg-panel text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">{title}</p>
      <p className="mt-2 whitespace-pre-line text-base leading-7 text-foreground">{body}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return content;
}

function HeartIcon(props: React.ComponentProps<typeof Star>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 20s-6.5-4.35-9-8.22C1.08 8.93 2.33 5 6.33 5c2.11 0 3.42 1.17 4.12 2.4C11.15 6.17 12.46 5 14.57 5c4 0 5.25 3.93 3.33 6.78C18.5 15.65 12 20 12 20Z" />
    </svg>
  );
}
