import {notFound} from "next/navigation";
import JourneyPreview from "@/components/JourneyPreview";
import {TrekLanguageProvider} from "@/components/TrekLanguage";
import {trekLanguages,translateTrek,type TrekLanguage} from "@/lib/trek-translations";
const locales:TrekLanguage[]=trekLanguages.filter(lang=>lang!=="en");
export const dynamicParams=false;
export function generateStaticParams(){return locales.map(lang=>({lang}));}
async function language(params:Promise<{lang:string}>){const {lang}=await params;if(!locales.includes(lang as TrekLanguage))notFound();return lang as TrekLanguage;}
export async function generateMetadata({params}:{params:Promise<{lang:string}>}){const lang=await language(params);return {title:translateTrek(lang,"Five-day Erg Zahar trek from M’Hamid"),description:translateTrek(lang,"Five days on foot from M’Hamid to Erg Zahar, with a local guide, pack camels and four mobile-camp nights. Explore the itinerary and animated route."),robots:{index:false,follow:false}};}
export default async function Page({params}:{params:Promise<{lang:string}>}){const lang=await language(params);return <main id="main" lang={lang} className="bg-[#f2e8d7] text-[#382515] pb-0!"><TrekLanguageProvider lang={lang}><JourneyPreview/></TrekLanguageProvider></main>}
