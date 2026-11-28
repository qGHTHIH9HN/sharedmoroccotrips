"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, ArrowLeft } from "lucide-react";
import Link from "next/link";
const stops = [
 {name:"M’hamid village", short:"M’hamid", title:"Meet your local team", text:"The journey begins at the edge of the desert. Meet the people who will walk with you and help prepare the caravan."},
 {name:"Palm grove", short:"Palm grove", title:"Beneath the date palms", text:"Leave the village behind and discover the palm groves. Walking gives you time to notice the changing landscape."},
 {name:"Desert plateau", short:"Plateau", title:"Across the open hammada", text:"Stony ground and distant ridges open up around you. Your guide chooses the pace, with pauses along the way."},
 {name:"The dunes", short:"Dunes", title:"Step into the sand", text:"The hard ground gives way to soft ridges. Follow the caravan between the dunes and take in the quiet."},
 {name:"Night at camp", short:"Camp", title:"A slower evening in the Sahara", text:"The walking day ends at camp, with time to rest, share tea and enjoy the evening together."},
];
const gold="#a56f26";
function Palm({x,y,scale=1}:{x:number;y:number;scale?:number}) {return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={gold} strokeWidth="1.5" fill="none" strokeLinecap="round"><path d="M0 0Q5-34 0-66M-4 0Q0-35-4-63M0-65q-24-28-43-12 26-5 43 12M0-65q-30-9-42 12 25-15 42-12M0-65q23-29 42-15-25-2-42 15M0-65q28-7 42 13-25-14-42-13M0-65q-9-29-23-28 16 12 23 28M0-65q8-30 21-29-15 12-21 29"/></g>}
export default function JourneyPreview() {
 const [position,setPosition]=useState(0);const [playing,setPlaying]=useState(false);const [reduced,setReduced]=useState(false);const clock=useRef(0);
 useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setReduced(q.matches);setPlaying(!q.matches);};update();q.addEventListener('change',update);return()=>q.removeEventListener('change',update)},[]);
 useEffect(()=>{if(!playing)return;let frame=0;let previous=0;const tick=(now:number)=>{if(previous)clock.current=(clock.current+Math.min(now-previous,80))%36000;previous=now;const cycle=clock.current/36000;const section=cycle*5;const stage=Math.floor(section);const local=section-stage;const travel=Math.max(0,Math.min(1,(local-.32)/.68));const smooth=travel*travel*(3-2*travel);setPosition(stage===4?1:(stage+smooth)/4);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[playing]);
 const active=Math.min(4,Math.round(position*4));const cx=130+position*840;const cy=330+Math.sin(position*Math.PI*4)*7;
 function select(index:number){setPlaying(false);setPosition(index/4);clock.current=index/5*36000;}
 return <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 sm:py-14">
 <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-widest text-[#956b36] uppercase"><Link href="/" className="inline-flex items-center gap-2"><ArrowLeft className="size-3"/>Back to homepage</Link><span>Interactive concept · preview only</span></div>
 <header className="mx-auto mt-10 max-w-3xl text-center"><p className="text-xs tracking-[.3em] text-[#a56f26] uppercase">Step into the Sahara</p><h1 className="mt-5 font-serif! text-5xl! leading-none! text-[#382515] sm:text-7xl!">Follow your desert journey</h1><p className="mt-4 font-serif text-2xl italic text-[#71512b]">Walk with the caravan. Discover what awaits along the way.</p></header>
 <div className="mt-9 overflow-hidden rounded-sm border border-[#a56f26]/20 bg-[#f7eddb]">
 <div className="overflow-x-auto"><svg viewBox="0 0 1100 420" role="img" aria-label="Animated illustration of a nomad leading two camels from M’hamid through palms, plateau and dunes to camp" className="block min-w-[800px] w-full">
 <defs><linearGradient id="journey-sky" x2="0" y2="1"><stop stopColor="#faf2e4"/><stop offset="1" stopColor="#eddbb8"/></linearGradient><clipPath id="journey-camel-frame"><rect x="1298" y="140" width="400" height="425"/></clipPath></defs>
 <rect width="1100" height="420" fill="url(#journey-sky)"/>
 <g stroke="#bb955d" strokeWidth="1" fill="none" opacity=".35"><path d="M0 200 90 145l60 34 90-52 90 68 90-48 90 42 80-55 110 57 70-29 90 40 80-30 80 38"/><path d="m0 223 101-42 68 33 77-49 77 48 112-28 75 31 84-34 105 40 91-22 100 27 80-29 130 45"/></g>
 <g stroke={gold} strokeWidth="1.6" fill="#ead7b5"><path d="M49 299v-88h40v88m-37-86v-11h7v11m9 0v-11h7v11m8 0v-11h7v11M92 301V190h45v111m-44-110v-12h8v12m9 0v-12h8v12m9 0v-12h9v12M140 301v-68h39v68m-32-4v-23q12-15 23 0v23M104 301v-26q10-14 21 0v26M62 230h7v10h-7m43-25h7v10h-7m11 16h7v10h-7M29 302h167"/></g>
 <Palm x={218} y={300} scale={1.15}/><Palm x={265} y={305} scale={1.55}/><Palm x={315} y={301} scale={1.05}/><Palm x={348} y={307} scale={.8}/>
 <g stroke={gold} strokeWidth="1.4" fill="#e8d0a6"><path d="m382 278 41-21 21-38 62-5 14 19 40 2 26 35 36 11M396 279l41-16 18-32 46-7 11 21 41-2 18 31"/><path d="m450 239-4 29m22-39-7 34m24-35-6 40m52-23 17 27M386 296l60-8 61 10 63-7 54 11" fill="none"/></g>
 <g stroke={gold} strokeWidth="1.5" fill="#e9cda0"><path d="M612 304q55-77 112-96 68 15 137 96M655 304q89-48 154-43 48 9 95 43"/><path d="M724 208q-9 48-67 93M738 222q55 52 123 82M658 289q55-34 99-31" fill="none"/></g>
 <g stroke={gold} strokeWidth="1.6" fill="#e5c598"><path d="m865 251 96-51 103 51-103-24zM879 250l-12 58h184l-6-58M961 227l-41 81h78zM961 227v81M865 251l-23 58m222-58 21 58M884 286h24v22h-24m130-22h24v22h-24"/><path d="m1025 116q-26 3-23 27t29 20q-29-11-6-47z"/><path d="M1061 143v10m-5-5h10m-78-18v8m-4-4h8" fill="none"/></g>
 <path d="M75 335Q180 312 265 333T475 335T685 332T970 335" fill="none" stroke="#b58b4b" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round"/>
 <g transform={`translate(${cx} ${cy})`}>
 <svg x="-118" y="-71" width="65" height="69" viewBox="1298 140 400 425"><image href="/adventure-artwork.png" width="2172" height="724" clipPath="url(#journey-camel-frame)"/></svg>
 <svg x="-58" y="-75" width="70" height="74" viewBox="1298 140 400 425"><image href="/adventure-artwork.png" width="2172" height="724" clipPath="url(#journey-camel-frame)"/></svg>
 <g stroke="#79501f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M0-45Q17-38 26-48" fill="none"/><path d="M29-49q-7-12-4-21 8-8 14-1l-1 12-9 10z" fill="#c2995c"/><path d="m26-67 14-4m-15 9 13-4" fill="none"/><path d="M29-52q-4 18-15 38l19 8 13-12-9-33z" fill="#c2995c"/><path d="m30-48-6 13-12-3m23-6 12 10 10-4M26-8l-4 6-7 1m20-7 8 5 6 1M51-50l5 48" fill="none"/></g>
 </g>
 {[130,340,550,760,970].map((x,i)=><g key={x}><circle cx={x} cy="351" r={active===i?8:4} fill={active===i?gold:'#c5a36d'} stroke="#faf2e4" strokeWidth="3"/><text x={x} y="388" textAnchor="middle" fill="#62431f" fontFamily="Georgia,serif" fontSize="16">{String(i+1).padStart(2,'0')} · {stops[i].short}</text></g>)}
 </svg></div>
 <div className="grid border-t border-[#a56f26]/20 md:grid-cols-[1fr_320px]"><div className="p-6 sm:p-8" aria-live={playing?'off':'polite'}><p className="text-[10px] tracking-[.2em] text-[#a56f26] uppercase">Stop {active+1} · {stops[active].name}</p><h2 className="mt-2 mb-3! font-serif! text-3xl!">{stops[active].title}</h2><p className="max-w-xl text-sm leading-relaxed text-[#765a38]">{stops[active].text}</p></div><div className="flex flex-col justify-center gap-4 p-6 sm:p-8"><div className="flex gap-3"><button onClick={()=>setPlaying(!playing)} className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#835923] px-5 py-3 text-sm text-white">{playing?<Pause className="size-4"/>:<Play className="size-4"/>}{playing?'Pause':'Play journey'}</button><button aria-label="Restart journey" onClick={()=>{clock.current=0;setPosition(0);setPlaying(!reduced)}} className="rounded-sm border border-[#a56f26]/40 p-3"><RotateCcw className="size-4"/></button></div><label className="text-xs text-[#765a38]">Explore the route<input aria-label="Journey progress" type="range" min="0" max="100" value={position*100} onChange={e=>{const p=Number(e.target.value)/100;setPlaying(false);setPosition(p);clock.current=p*.8*36000}} className="mt-3 block w-full accent-[#a56f26]"/></label></div></div>
 </div>
 <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5" role="group" aria-label="Choose a journey stop">{stops.map((s,i)=><button key={s.name} onClick={()=>select(i)} aria-pressed={active===i} className={`rounded-sm border px-3 py-3 text-xs transition ${active===i?'border-[#a56f26] bg-[#a56f26] text-white':'border-[#a56f26]/25 text-[#765a38] hover:border-[#a56f26]'}`}>{i+1}. {s.name}</button>)}</div>
 <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-relaxed text-[#876d4c]">Motion prototype with illustrative stops, not a confirmed itinerary or geographical map. The final route, artwork and descriptions will follow the selected trek.{reduced?' Automatic playback is off because reduced motion is enabled.':''}</p>
 </section>;
}
