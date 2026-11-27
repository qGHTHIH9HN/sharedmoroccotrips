import AdventureIcon from "@/components/AdventureIcon";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Mountain,
  Tent,
  Compass,
  Sun,
  Users,
  MapPin,
  Footprints,
  CalendarDays,
  ChevronDown,
  Route,
  HandHeart,
} from "lucide-react";
import {
  catalogue,
  image,
  money,
  hasPrice,
  route,
  text,
  Row,
} from "@/lib/content";
const wrap = "mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14";
const gold = "text-[#d8a54f]";
const button =
  "inline-flex items-center justify-center gap-5 rounded-sm border border-[#d7a14b] bg-linear-to-br from-[#cf9640] to-[#986022] px-6 py-3.5 text-xs font-bold tracking-wide text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8a54f]";
function Ornament() {
  return (
    <div
      aria-hidden="true"
      className="my-4 flex items-center gap-1 text-[#bd8638]"
    >
      <span className="h-px w-7 bg-current" />
      <span className="size-1 rotate-45 border border-current" />
      <span className="h-px w-10 bg-current" />
    </div>
  );
}
function JourneyCard({ s }: { s: Row }) {
  return (
    <Link
      href={route(s)}
      className="group overflow-hidden rounded-sm border border-[#b78539]/25 bg-[#281b10] transition hover:border-[#d8a54f]"
    >
      <div className="relative aspect-[1.75] overflow-hidden">
        <Image
          src={image(s.featured_image)}
          alt={s.title}
          fill
          sizes="(max-width:768px) 100vw, 30vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="mb-2 flex items-center gap-2 text-[11px] text-[#d7bb8a]">
          <CalendarDays className="size-3" />
          {s.duration}
        </p>
        <h3 className="font-serif text-2xl leading-tight text-[#fff4df]">
          {s.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#d3c2aa]">
          {text(s.excerpt)}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[#e7b65f]">
          <span className="inline-flex items-center gap-2">
            VIEW JOURNEY <ArrowRight className="size-3.5" />
          </span>
          <span>
            {hasPrice(s) && "From "}
            {money(s)}
          </span>
        </div>
      </div>
    </Link>
  );
}
export default async function Home() {
  const c = await catalogue();
  const selected = [
    "shared-marrakech-merzouga-desert-tour-3-days",
    "shared-imlil-atlas-mountains-day-trip-marrakech-camel",
    "shared-marrakech-erg-chigaga-desert-tour-3-days",
  ]
    .map((slug) => c.services.find((s) => s.slug === slug))
    .filter((s): s is Row => !!s);
  const posts = c.posts.filter((p) => image(p.featured_image)).slice(0, 4);
  const benefits = [
    {
      kind: "hiking" as const,
      title: "Hiking & village walks",
      description: "Follow mountain paths and explore villages on foot.",
    },
    {
      kind: "mountains" as const,
      title: "Atlas mountains",
      description:
        "Discover high valleys, terraced slopes and mountain scenery.",
    },
    {
      kind: "nomad" as const,
      title: "Nomadic traditions",
      description: "Tea, conversation and a welcome rooted in the Sahara.",
    },
    {
      kind: "camel" as const,
      title: "Camel journeys",
      description: "Experience the dunes at the gentle pace of a camel ride.",
    },
    {
      kind: "camp" as const,
      title: "Desert camps",
      description: "Discover the camp stays offered on our desert itineraries.",
    },
  ];
  const faqs = [
    [
      "Is every journey a trek?",
      "Our catalogue includes shared desert tours, mountain day trips, activities and longer circuits. Check each itinerary for walking time and transport before choosing.",
    ],
    [
      "Can I travel on my own?",
      "Yes. You can enquire about joining a shared departure. Our team will confirm availability, room arrangements and any supplements for your dates.",
    ],
    [
      "What should I pack?",
      "Bring comfortable shoes, sun protection, a reusable water bottle and layers for cool evenings. Mountain and desert trips need different equipment; ask us for advice for your route and season.",
    ],
    [
      "What is included in the price?",
      "Inclusions vary by itinerary. Each tour page lists its accommodation, meals, transport and activities, together with exclusions and optional upgrades.",
    ],
    [
      "When is the best time to go?",
      "Spring and autumn are popular for desert journeys. Mountain conditions depend on altitude and season. Share your dates and we will help you choose an appropriate route.",
    ],
  ];
  return (
    <div className="bg-[#201409] font-sans text-[#f6ead4] selection:bg-[#b88437] selection:text-white">
      <header className="border-b border-[#d8a54f]/25 bg-[#21170e]">
        <div
          className={
            wrap + " flex flex-wrap items-center justify-between gap-4 py-5"
          }
        >
          <Link href="/" className="flex items-center gap-3">
            <AdventureIcon
              kind="mountains"
              className="size-12 text-[#d8a54f]"
            />
            <span className="font-serif text-2xl leading-none">
              Shared Morocco
              <span className="mt-1 block font-sans text-[9px] tracking-[.32em] text-[#d8a54f] uppercase">
                Journeys with a local soul
              </span>
            </span>
          </Link>
          <nav
            aria-label="Homepage navigation"
            className="flex gap-5 text-xs sm:gap-8"
          >
            <a href="#journeys">Our journeys</a>
            <a href="#stories">Travel guides</a>
            <Link href="/contact-us">Contact</Link>
          </nav>
          <Link
            href="/contact-us"
            className="hidden border border-[#b78539]/60 px-5 py-2.5 text-xs text-[#e4ba78] lg:block"
          >
            Plan your adventure ↗
          </Link>
        </div>
      </header>
      <main id="main" className="pb-0!">
        <section className="relative isolate flex min-h-[650px] items-center overflow-hidden sm:min-h-[660px]">
          <Image
            src={image(
              "assets/uploads/services/mtm_tour_1c9a67d44c13ee5a137c94dd26835238_1792799292_59737303.webp",
            )}
            alt="Mountain villages and terraced valleys in Morocco’s High Atlas"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[65%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#160e07]/95 via-[#241509]/65 to-[#241509]/10" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#201409]/70 to-transparent" />
          <div className={wrap + " py-14"}>
            <div className="mb-6 inline-flex items-center gap-2 border-y border-[#b98537]/60 py-2 text-[10px] tracking-[.16em] uppercase">
              <Compass className="size-3 text-[#d8a54f]" />
              Morocco, beyond the ordinary
            </div>
            <h1 className="max-w-3xl font-serif! text-[52px]! leading-[.96]! font-semibold! tracking-[-.025em]! text-[#fff3df] sm:text-[76px]!">
              Follow the ancient paths.
              <br />
              <span className="text-[#e3b770]">Share the adventure.</span>
            </h1>
            <Ornament />
            <p className="max-w-lg text-base leading-relaxed text-[#f2e2cb] sm:text-lg">
              From Atlas mountain villages to the open Sahara, discover the
              landscapes and local encounters that make Morocco unforgettable.
            </p>
            <div className="my-7 flex max-w-xl flex-wrap gap-x-7 gap-y-4 text-xs text-[#f6e5c9]">
              {(
                [
                  ["hiking", "Mountain trails"],
                  ["nomad", "Nomadic life"],
                  ["camel", "Camel journeys"],
                  ["camp", "Desert nights"],
                ] as const
              ).map(([kind, label]) => (
                <span key={kind} className="flex items-center gap-2">
                  <AdventureIcon
                    kind={kind}
                    className="size-12 text-[#d8a54f]"
                  />
                  {label}
                </span>
              ))}
            </div>
            <a href="#journeys" className={button}>
              EXPLORE OUR JOURNEYS <ArrowRight className="size-4" />
            </a>
            <p className="mt-6 text-xs text-[#ddc8a9]">
              Local knowledge. Real places. Good company.
            </p>
          </div>
          <div className="absolute top-8 right-10 hidden size-28 rotate-12 items-center justify-center rounded-full border border-[#d8a54f]/60 bg-[#241608]/80 text-center lg:flex">
            <div>
              <Mountain
                className="mx-auto mb-1 size-9 text-[#d8a54f]"
                strokeWidth={1}
              />
              <span className="text-[10px] tracking-[.2em] text-[#f0d4a3]">
                MOROCCO
                <br />
                LOCAL SOUL
              </span>
            </div>
          </div>
        </section>
        <div className="border-y border-[#b78539]/25 bg-[#2e2114]">
          <div
            className={
              wrap +
              " grid grid-cols-2 gap-5 py-6 text-xs text-[#f0d7ac] md:grid-cols-4"
            }
          >
            {[
              [MapPin, "Local Moroccan team"],
              [Users, "Shared & private options"],
              [Route, "Sahara, Atlas & coast"],
              [Compass, "Help choosing your route"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Tent;
              return (
                <div
                  key={String(label)}
                  className="flex items-center justify-center gap-3"
                >
                  <I className="size-6 shrink-0" strokeWidth={1.3} />
                  {String(label)}
                </div>
              );
            })}
          </div>
        </div>
        <section className="bg-[#f2e8d7] text-[#382515]">
          <div
            className={
              wrap + " grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7"
            }
          >
            <div className="sm:col-span-2 lg:col-span-5 lg:mb-2">
              <p className="text-xs font-bold tracking-wider text-[#a76a23]">
                WHY MOROCCO
              </p>
              <h2 className="mt-3 font-serif! text-4xl! leading-none! font-semibold!">
                More than a place.
                <br />A way of life.
              </h2>
              <Ornament />
              <p className="max-w-2xl text-sm leading-relaxed">
                Winding village paths, tea poured slowly, the hush of the dunes.
                Find a journey that brings you closer.
              </p>
            </div>
            {benefits.map(({ kind, title, description }) => (
              <div
                key={title}
                className="group border-t border-[#aa7941]/35 pt-5 text-center"
              >
                <AdventureIcon
                  kind={kind}
                  className="mx-auto mb-5 h-36 w-full max-w-48"
                />
                <h3 className="mb-3 text-xs font-bold leading-relaxed uppercase">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="journeys" className={wrap + " scroll-mt-6 py-14"}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className={gold + " text-[10px] tracking-[.2em] uppercase"}>
                Find your next story
              </p>
              <h2 className="mt-2 font-serif! text-4xl! text-[#fff0d6] sm:text-5xl!">
                From the mountains to the dunes
              </h2>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-3 text-xs text-[#e4ba78]"
            >
              ALL TOURS <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1fr_240px]">
            <div className="grid gap-5 md:grid-cols-3">
              {selected.map((s) => (
                <JourneyCard key={s.id} s={s} />
              ))}
            </div>
            <aside className="border-t border-[#b78539]/30 pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-7">
              <h3 className="text-xs font-bold tracking-wide">
                BEFORE YOU BOOK
              </h3>
              <Ornament />
              <ul className="space-y-5 text-sm text-[#e8d2b0]">
                {[
                  "Read the day-by-day route",
                  "Compare rooms and camp options",
                  "Check meals and activities",
                  "Confirm your departure date",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Compass
                      className="size-5 shrink-0 text-[#d8a54f]"
                      strokeWidth={1.2}
                    />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-[#bda98c]">
                Each journey has its own inclusions. See the tour page for the
                full details.
              </p>
              <Link href="/tours" className={button + " mt-7 w-full"}>
                SEE ALL TOURS <ArrowRight className="size-4" />
              </Link>
            </aside>
          </div>
        </section>
        <section className="bg-[#efe2cb] text-[#382515]">
          <div
            className={wrap + " grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4"}
          >
            {[
              {
                Icon: Users,
                title: "WHO IS IT FOR?",
                body: "Solo travellers, couples, friends and families. Choose a shared journey or ask about a private route.",
              },
              {
                Icon: Sun,
                title: "WHEN TO TRAVEL",
                body: "Desert, mountains and coast each have their own seasons. Choose your route around your dates.",
              },
              {
                Icon: Footprints,
                title: "FIND YOUR PACE",
                body: "Sightseeing by road, village walks or a mountain day trip. Check the activity level of your itinerary.",
              },
              {
                Icon: Tent,
                title: "NIGHTS IN MOROCCO",
                body: "From guesthouses to desert camps, explore the accommodation listed for your chosen journey.",
              },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <Icon
                  className="size-9 shrink-0 text-[#926531]"
                  strokeWidth={1}
                />
                <div>
                  <h3 className="mb-3 text-xs font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="stories" className={wrap + " scroll-mt-6 py-14"}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className={gold + " text-[10px] tracking-[.2em] uppercase"}>
                A little knowledge goes a long way
              </p>
              <h2 className="mt-2 font-serif! text-4xl! text-[#fff0d6]">
                Travel guides & stories
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 text-xs text-[#e4ba78]"
            >
              ALL ARTICLES <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p) => (
              <Link
                key={p.id}
                href={"/blog/" + encodeURIComponent(p.slug)}
                className="group overflow-hidden rounded-sm border border-[#b78539]/30"
              >
                <div className="relative aspect-[1.7] overflow-hidden">
                  <Image
                    src={image(p.featured_image)}
                    alt={p.title}
                    fill
                    sizes="(max-width:640px) 100vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="min-h-16 text-sm leading-relaxed text-[#fff0d6]">
                    {p.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-wider text-[#d8a54f]">
                    READ THE GUIDE <ArrowRight className="size-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-[#f2e8d7] text-[#382515]">
          <div className={wrap + " grid gap-10 py-12 lg:grid-cols-[1fr_1.2fr]"}>
            <div>
              <p className="text-xs font-bold tracking-wide">
                YOUR QUESTIONS, ANSWERED
              </p>
              <h2 className="mt-3 font-serif! text-4xl!">
                Before the adventure
              </h2>
              <Ornament />
              {faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-[#b58c58]/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-sm font-medium">
                    {q}
                    <ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-[#6b5034]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
            <div className="relative isolate flex min-h-[420px] items-end overflow-hidden rounded-sm p-7 text-[#fff0d6] sm:p-10">
              <Image
                src={image(
                  "public/assets/images/intent/marrakech/sahara-morocco.jpg",
                )}
                alt="Soft evening light over Moroccan Sahara dunes"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="-z-20 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#201409] via-[#201409]/50 to-transparent" />
              <div>
                <AdventureIcon
                  kind="camp"
                  className="mb-5 size-20 text-[#e4ba78]"
                />
                <h2 className="max-w-sm font-serif! text-4xl! leading-none! text-[#ffe5b6] sm:text-5xl!">
                  Your next adventure
                  <br />
                  starts here.
                </h2>
                <p className="my-5 max-w-xs text-sm leading-relaxed">
                  Tell us when you’re coming, who you’re travelling with and
                  what you’d love to see.
                </p>
                <Link href="/contact-us" className={button}>
                  PLAN WITH OUR LOCAL TEAM <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer
        className={
          wrap +
          " flex flex-wrap items-center justify-between gap-6 py-8 text-xs text-[#c9ae86]"
        }
      >
        <Link
          href="/"
          className="flex items-center gap-3 font-serif text-xl text-[#f3dfbc]"
        >
          <Mountain className="size-7 text-[#d8a54f]" strokeWidth={1} />
          Shared Morocco Trips
        </Link>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <Link href="/tours">All tours</Link>
          <Link href="/contact-us">Contact</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-and-conditions">Terms</Link>
        </nav>
        <span>© {new Date().getFullYear()} Shared Morocco Trips</span>
      </footer>
    </div>
  );
}
