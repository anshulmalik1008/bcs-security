"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ChevronDown,Menu,Search,X,CalendarDays} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import ThemeToggle from "@/components/ThemeToggle";
import {menus,menuKeys,type MenuKey} from "@/lib/navigation";
export default function SiteHeader(){
 const [active,setActive]=useState<MenuKey|null>(null),[mobile,setMobile]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState("");
 const root=useRef<HTMLElement>(null),closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null),pathname=usePathname();
 const cancel=()=>{if(closeTimer.current)clearTimeout(closeTimer.current)};
 const open=(key:MenuKey)=>{cancel();setSearch(false);setActive(key)};
 const delayClose=()=>{cancel();closeTimer.current=setTimeout(()=>setActive(null),180)};
 useEffect(()=>{setActive(null);setMobile(false);setSearch(false)},[pathname]);
 useEffect(()=>{function key(e:KeyboardEvent){if(e.key==="Escape"){setActive(null);setSearch(false);setMobile(false)}}function click(e:PointerEvent){if(root.current&&!root.current.contains(e.target as Node)){setActive(null);setSearch(false)}}document.addEventListener("keydown",key);document.addEventListener("pointerdown",click);return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",click);cancel()}},[]);
 const all=menuKeys.flatMap(key=>menus[key].sections.flatMap(section=>section.items.map(item=>({...item,key}))));
 const results=all.filter(item=>(item.title+" "+item.description).toLowerCase().includes(query.toLowerCase())).slice(0,8);
 return <header ref={root} className="relative z-50 bg-white border-b border-green-100">
  <div className="bg-[#147a3e] text-white text-center text-xs sm:text-sm px-4 py-2.5 tracking-wide">
   <span className="font-semibold">BCS — Security, intelligence & business transformation.</span> <Link href="/demo" className="ml-2 underline underline-offset-4 hover:text-green-100">Request a demo <ArrowRight className="inline h-3.5 w-3.5"/></Link>
  </div>
  <div className="mx-auto max-w-[1600px] px-5 lg:px-9 h-[90px] flex items-center justify-between gap-4">
   <BrandLogo/>
   <nav aria-label="Primary navigation" className="hidden lg:flex items-center h-full gap-1 xl:gap-3">
    {menuKeys.map(key=><button key={key} type="button" onMouseEnter={()=>open(key)} onClick={()=>setActive(active===key?null:key)} aria-expanded={active===key} aria-controls="bcs-mega-menu" className={`nav-item ${active===key?"nav-active":""}`}>{menus[key].title}<ChevronDown className={`h-4 w-4 transition-transform ${active===key?"rotate-180":""}`}/></button>)}
    <Link href="/about" className="nav-item">About</Link><Link href="/resources" className="nav-item">Resources</Link><Link href="/contact" className="nav-item">Contact</Link>
   </nav>
   <div className="flex items-center gap-2 lg:gap-4 shrink-0">
    <ThemeToggle/>
    <button type="button" aria-label="Search BCS capabilities" onClick={()=>{setSearch(!search);setActive(null)}} className="rounded-full p-2.5 hover:bg-green-50 hover:text-green-700"><Search className="h-5 w-5"/></button>
    <Link href="/demo" className="hidden sm:inline-flex items-center gap-2 bg-[#168342] hover:bg-[#106631] text-white rounded-lg px-4 lg:px-5 py-3 text-sm font-bold transition-colors"><CalendarDays className="w-4 h-4"/> Book a demo</Link>
    <button type="button" onClick={()=>{setMobile(!mobile);setActive(null)}} className="lg:hidden rounded-lg p-2.5 hover:bg-green-50" aria-label={mobile?"Close navigation":"Open navigation"}>{mobile?<X/>:<Menu/>}</button>
   </div>
  </div>
  {search&&<div className="absolute inset-x-0 top-full z-50 bg-white shadow-mega border-t border-green-100 p-6"><div className="max-w-3xl mx-auto"><label htmlFor="bcs-search" className="text-xs font-bold uppercase tracking-wider text-green-800">Search BCS</label><input id="bcs-search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Endpoint security, SaaS security, cloud, payroll..." className="mt-2 w-full rounded-xl border border-green-200 p-4 outline-none focus:ring-2 focus:ring-green-200"/><div className="mt-4 grid sm:grid-cols-2 gap-2">{(query?results:all.slice(0,6)).map(item=><Link key={item.key+item.slug} href={`/${item.key}/${item.slug}`} className="rounded-lg px-3 py-2.5 hover:bg-green-50 text-sm font-medium">{item.title} <span className="text-xs text-slate-500">· {menus[item.key].title}</span></Link>)}{query&&results.length===0&&<p className="text-sm text-slate-500">No matching capability.</p>}</div></div></div>}
  {active&&!mobile&&<div id="bcs-mega-menu" className="absolute inset-x-0 top-full z-40 bg-black/20 min-h-[calc(100vh-125px)] px-4 pb-8" onMouseEnter={cancel} onMouseLeave={delayClose}><div className="max-w-[1510px] mx-auto mt-3 bg-white rounded-[24px] border border-green-100 shadow-mega p-7 xl:p-11 max-h-[calc(100vh-160px)] overflow-y-auto" style={{animation:"fadeIn .18s ease-out"}}>
    <div className="flex justify-between items-start border-b border-green-100 pb-6 mb-8 gap-4"><div><p className="eyebrow">Discover BCS</p><Link href={`/${active}`} className="mt-2 inline-flex gap-2 items-center text-3xl font-black hover:text-green-700">{menus[active].title}<ArrowRight className="h-5 w-5 text-green-700"/></Link><p className="mt-2 text-sm text-slate-500">{menus[active].subtitle}</p></div><button onClick={()=>setActive(null)} aria-label="Close menu" className="rounded-full p-2.5 hover:bg-green-50"><X className="w-5 h-5"/></button></div>
    <div className={`grid gap-8 xl:gap-9 ${active==="platform"?"grid-cols-4":"grid-cols-3"}`}>{menus[active].sections.map(section=><section key={section.heading}><h3 className="text-xs uppercase tracking-wider text-green-800 font-extrabold mb-6">{section.heading}</h3><div className="space-y-5">{section.items.map(item=>{const Icon=item.icon;return <Link href={`/${active}/${item.slug}`} key={item.slug} className="group flex gap-3 rounded-xl p-1 hover:bg-[#f1faf4]"><span className="shrink-0 w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center"><Icon className="w-5 h-5 text-green-700" strokeWidth={1.7}/></span><span><span className="block font-bold text-[14px] group-hover:text-green-700">{item.title}</span><span className="mt-1 block text-xs leading-relaxed text-slate-500">{item.description}</span></span></Link>})}</div></section>)}</div><div className="mt-8 border-t border-green-100 pt-5 flex items-center justify-between text-sm text-slate-500"><span>Explore BCS capabilities — on our website.</span><Link href="/demo" className="font-bold text-green-700 inline-flex items-center gap-2">Talk to BCS <ArrowRight className="h-4 w-4"/></Link></div>
   </div></div>}
  {mobile&&<nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full z-50 bg-white shadow-mega p-5 border-t border-green-100 max-h-[80vh] overflow-y-auto lg:hidden"><div className="space-y-1">{menuKeys.map(key=><div key={key}><button type="button" className="w-full flex items-center justify-between py-4 font-bold border-b border-green-50" aria-expanded={active===key} onClick={()=>setActive(active===key?null:key)}>{menus[key].title}<ChevronDown className={`w-4 h-4 ${active===key?"rotate-180":""}`}/></button>{active===key&&<div className="p-3 bg-green-50/40 rounded-xl">{menus[key].sections.map(sec=><div key={sec.heading} className="mt-4"><h3 className="text-xs font-bold text-green-700 uppercase tracking-wide">{sec.heading}</h3>{sec.items.map(item=><Link href={`/${key}/${item.slug}`} key={item.slug} className="block py-2.5 text-sm">{item.title}</Link>)}</div>)}</div>}</div>)}{[["About BCS","/about"],["Resources","/resources"],["Contact","/contact"],["Request a demo","/demo"]].map(([title,url])=><Link href={url} key={url} className="block py-4 font-bold border-b border-green-50">{title}</Link>)}</div></nav>}
 </header>;
}
