"use client";
import {createContext,useContext,useEffect} from "react";
import Link from "next/link";
import {dictionaries,languageNames,trekLanguages,trekPath,type TrekLanguage} from "@/lib/trek-translations";
const Context=createContext<TrekLanguage>("en");
export function TrekLanguageProvider({lang,children}:{lang:TrekLanguage;children:React.ReactNode}){
 useEffect(()=>{const old=document.documentElement.lang;document.documentElement.lang=lang;return()=>{document.documentElement.lang=old}},[lang]);
 return <Context.Provider value={lang}><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:p-4">{dictionaries[lang]["Skip to content"]}</a>{children}</Context.Provider>;
}
export function useTrekTranslation(){
 const lang=useContext(Context);
 return {lang,t:(text:string)=>dictionaries[lang][text]??text,number:(value:number|string)=>Number(value).toLocaleString(lang,{maximumFractionDigits:2})};
}
export function TrekLanguageSwitcher(){const {lang,t}=useTrekTranslation();return <nav aria-label={t("Page language")} className="flex flex-wrap items-center gap-1 border-t border-[#b9996d]/30 px-6 py-2 sm:justify-end sm:px-10">{trekLanguages.map(code=><Link key={code} href={trekPath(code)} hrefLang={code} lang={code} aria-current={lang===code?"page":undefined} className={`px-3 py-2 text-sm transition hover:bg-[#eadbc2] ${lang===code?"bg-[#382515] text-[#fff3df]":"text-[#6b5945]"}`}>{languageNames[code]}</Link>)}</nav>}
