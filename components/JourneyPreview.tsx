"use client";
import { useTrekTranslation, TrekLanguageSwitcher } from "./TrekLanguage";
import Image from "next/image";
import Link from "next/link";
import { Mountain, Footprints, Tent, MapPin, Backpack } from "lucide-react";
import DesertRouteMap from "./DesertRouteMap";
import TrekItinerary from "./TrekItinerary";
const wrap = "mx-auto max-w-7xl px-6 sm:px-10";
export default function JourneyPreview() {
 const {t,number}=useTrekTranslation();
 return <div data-design-version="erg-zahar-editorial-v1" className="bg-[#f6eddd] text-[#382515]">
 <header className="border-b border-[#b9996d]/30"><div className={wrap+" flex flex-wrap items-center justify-between gap-4 py-5"}>
 <Link href="/" className="flex items-center gap-3 font-serif text-2xl"><Mountain className="size-9 text-[#995529]" strokeWidth={1}/>Shared Morocco</Link>
 <nav aria-label={t("Trek page navigation")} className="flex flex-wrap items-center gap-5 text-sm sm:gap-8"><a className="hover:text-[#995529]" href="#itinerary">{t("The itinerary")}</a><a className="hover:text-[#995529]" href="#our-team">{t("Our team")}</a><a className="hidden hover:text-[#995529] sm:block" href="#included">{t("Practical guide")}</a><Link href="/contact-us" className="border border-[#995529] px-4 py-2 text-[#87471f]">{t("Plan my trek")}</Link></nav>
 </div><TrekLanguageSwitcher/></header>
 <section aria-labelledby="trek-title" className="relative isolate overflow-hidden bg-[#30291f]">
 <Image src="/journey/photos/caravan.webp" alt={t("A camel caravan with local guides leaving the M’Hamid palm grove")} fill priority sizes="100vw" className="object-cover object-[65%_50%]"/>
 <div className="absolute inset-0 bg-linear-to-r from-[#20160f]/90 via-[#20160f]/50 to-transparent"/>
 <div className={wrap+" relative py-20 sm:py-28 lg:py-32"}><p className="mb-6 text-xs tracking-[.24em] text-[#f1d6af] uppercase">{t("M’Hamid · Moroccan Sahara")}</p><h1 id="trek-title" className="max-w-2xl font-serif! text-6xl! leading-[.95]! font-normal! text-[#fff3df]! sm:text-8xl!">{t("Five days to")}<br/><em className="font-normal">Erg Zahar.</em></h1><p className="mt-7 max-w-md text-base leading-8 text-[#fff0dc]">{t("Walk with our local team. Sleep beside the dunes. Discover the desert at the pace of the caravan.")}</p><a href="#itinerary" className="mt-8 inline-flex bg-[#a75726] px-7 py-4 text-base text-white transition hover:bg-[#86411b]">{t("Explore the itinerary")}</a></div>
 </section>
 <div className="border-b border-[#b9996d]/40"><dl className={wrap+" grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4"}>{[{Icon:Footprints,label:t("5 days"),detail:t("On foot through the Sahara")},{Icon:Tent,label:t("4 desert nights"),detail:t("Mobile bivouacs")},{Icon:Backpack,label:t("Camel-supported"),detail:t("Main luggage carried")},{Icon:MapPin,label:t("Starts in M’Hamid"),detail:t("Returns to the M’Hamid area")}].map(({Icon,label,detail})=><div key={t(label)} className="flex items-center gap-3 px-2 sm:px-5"><Icon className="size-6 shrink-0 text-[#995529]" strokeWidth={1.3}/><div><dt className="font-serif text-xl">{t(label)}</dt><dd className="mt-1 text-xs leading-5 text-[#75634e]">{t(detail)}</dd></div></div>)}</dl></div>
 <section id="our-team" className={wrap+" grid items-center gap-9 py-16 md:grid-cols-2 lg:gap-16 lg:py-20"}>
 <div><p className="mb-4 text-xs tracking-[.22em] text-[#995529] uppercase">{t("A journey from our home")}</p><h2 className="font-serif! text-4xl! leading-[1.05]! sm:text-5xl!">{t("The desert, with those")}<br/>{t("who call it home.")}</h2><div className="my-6 h-px w-16 bg-[#a75726]"/><p className="text-base leading-8 text-[#6b5945]">{t("We are a local team from M’Hamid. On this five-day trek, we walk with you to Erg Zahar, carrying the camp by camel and sharing the everyday rhythm of the desert.")}</p><p className="mt-4 text-base leading-8 text-[#6b5945]">{t("Your guide, camel handlers and cook travel with you. Between the walking stages, there is time for tea, shared meals and the quiet of the bivouac.")}</p></div>
 <figure className="relative aspect-[4/3] overflow-hidden"><Image src="/journey/photos/guides.webp" alt={t("Local guides walking alongside loaded pack camels")} fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover"/></figure>
 </section>
 <DesertRouteMap/><TrekItinerary/>
 <section className="border-t border-[#b9996d]/30 bg-[#e9dbc4]"><div className={wrap+" grid items-center gap-8 py-14 md:grid-cols-[.7fr_1fr] md:gap-14"}><figure className="relative aspect-[4/3] overflow-hidden"><Image src="/journey/photos/team.webp" alt={t("The local camel team in the M’Hamid desert")} fill sizes="(max-width:768px) 100vw, 35vw" className="object-cover"/></figure><div><p className="mb-4 text-xs tracking-[.22em] text-[#995529] uppercase">{t("Plan directly with the local team")}</p><h2 className="font-serif! text-4xl! leading-tight! sm:text-5xl!">{t("Let’s prepare your")}<br/>{t("desert journey.")}</h2><p className="mt-5 max-w-lg text-base leading-8 text-[#6b5945]">{t("Tell us your dates, how many people are travelling and where you will be coming from. We’ll help you prepare your five days to Erg Zahar.")}</p><Link href="/contact-us" className="mt-7 inline-flex bg-[#a75726] px-6 py-4 text-base text-white hover:bg-[#86411b]">{t("Enquire about this trek")}</Link></div></div></section>
 <footer className="bg-[#2b2117] text-[#f6eddd]"><div className={wrap+" flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center"}><Link href="/" className="font-serif text-2xl">Shared Morocco</Link><p className="text-sm text-[#d5c7b5]">{t("Journeys on foot, with a team from M’Hamid.")}</p><nav aria-label={t("Footer")} className="flex gap-5 text-sm"><a href="#itinerary">{t("Itinerary")}</a><a href="#our-team">{t("Our team")}</a><Link href="/contact-us">{t("Contact")}</Link></nav></div></footer>
 </div>;
}
