"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect,useRef,useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X, ExternalLink } from "lucide-react";
import { menus, menuKeys, type MenuKey } from "@/lib/navigation";
export default function SiteHeader(){
 const [active,setActive]=useState<MenuKey|null>(null);
 const [mobile,setMobile]=useState(false);
 const [query,setQuery]=useState("");
 const [search,setSearch]=useState(false);
 const headerRef=useRef<HTMLElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const pathname=usePathname();
 useEffect(()=>{setActive(null);setMobile(false);setSearch(false);},[pathname]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setActive(null);setSearch(false);setMobile(false);}};document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey);},[]);
 useEffect(()=>{const onPointer=(e:PointerEvent)=>{if(headerRef.current&&!headerRef.current.contains(e.target as Node)){setActive(null);setSearch(false);}};document.addEventListener("pointerdown",onPointer);return()=>document.removeEventListener("pointerdown",onPointer);},[]);
 useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current)},[]);
 const openMenu=(key:MenuKey)=>{if(closeTimer.current)clearTimeout(closeTimer.current);setSearch(false);setActive(key);};
 const closeLater=()=>{if(closeTimer.current)clearTimeout(closeTimer.current);closeTimer.current=setTimeout(()=>setActive(null),170);};
 const all=menuKeys.flatMap(key=>menus[key].sections.flatMap(section=>section.items.map(item=>({...item,key}))));
 const found=all.filter(x=>(x.title+" "+x.description).toLowerCase().includes(query.toLowerCase())).slice(0,7);
 return <header ref={headerRef} className="relative z-50 bg-white">
  <div className="bg-[#112a56] text-center text-white text-xs sm:text-sm font-semibold py-3 px-4">
    BCS — Making the future work easy for everyone <a className="underline underline-offset-4 ml-2" href="https://budgetreecs.com/" target="_blank" rel="noreferrer">Explore BCS <ArrowRight className="inline h-3.5 w-3.5"/></a>
  </div>
  <div className="hidden lg:flex justify-end gap-4 px-7 py-3 text-xs text-slate-600 border-b border-slate-100">
   <a href="https://budgetreecs.com/" target="_blank" rel="noreferrer">Official website</a><span>|</span><a href="https://budgetreecs.com/" target="_blank" rel="noreferrer">Contact us</a>
  </div>
  <div className="mx-auto flex h-[75px] max-w-[1600px] items-center justify-between px-5 lg:px-7 gap-6">
   <Link href="/" className="shrink-0 flex items-center gap-2.5" aria-label="BCS home"><span className="logo-mark">B</span><span className="text-2xl font-black tracking-[-.06em] text-[#111]">BCS<span className="text-[#0878bc]">.</span></span></Link>
   <nav aria-label="Primary" className="hidden lg:flex items-stretch h-full gap-1 xl:gap-4">
    {menuKeys.map(key=><button key={key} aria-expanded={active===key} aria-controls="mega-menu" onMouseEnter={()=>openMenu(key)} onClick={()=>setActive(active===key?null:key)} className={`nav-item ${active===key?"nav-active":""}`}>{menus[key].title}<ChevronDown className={`h-4 w-4 transition-transform ${active===key?"rotate-180":""}`}/></button>)}
    <a href="https://budgetreecs.com/" target="_blank" rel="noreferrer" className="nav-item">About BCS</a>
    <a href="https://budgetreecs.com/" target="_blank" rel="noreferrer" className="nav-item">Resources</a>
   </nav>
   <div className="ml-auto flex items-center gap-3 lg:gap-5">
    <button aria-label="Search services" onClick={()=>{setSearch(!search);setActive(null);}} className="p-2 hover:text-flame"><Search className="h-[22px] w-[22px]"/></button>
    <a href="https://budgetreecs.com/" target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-[#1368a8] hover:bg-[#0d4c7c] text-white rounded-md px-5 py-3 text-sm font-bold transition-colors">Contact BCS <ArrowRight className="h-4 w-4"/></a>
    <button className="lg:hidden p-2" aria-label={mobile?"Close menu":"Open menu"} onClick={()=>{setMobile(!mobile);setActive(null)}}>{mobile?<X/>:<Menu/>}</button>
   </div>
  </div>
  {search&&<div className="absolute left-0 right-0 top-full z-50 bg-white border-t shadow-mega p-5"><div className="max-w-3xl mx-auto"><label htmlFor="search" className="text-sm font-bold">Search BCS capabilities</label><input id="search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try data analytics, payroll, recruitment..." className="mt-2 w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"/><div className="mt-3 space-y-1">{(query?found:all.slice(0,5)).map((x,i)=><Link key={x.key+x.slug+i} className="block rounded p-2 hover:bg-slate-50" href={`/${x.key}/${x.slug}`}>{x.title} <span className="text-xs text-slate-500">• {menus[x.key].title}</span></Link>)}{query&&found.length===0&&<p className="text-sm text-slate-500">No matching services found.</p>}</div></div></div>}
  {active&&!mobile&&<div id="mega-menu" onMouseEnter={()=>{if(closeTimer.current)clearTimeout(closeTimer.current)}} onMouseLeave={closeLater} className="absolute left-0 right-0 top-full bg-black/15 px-3 lg:px-9 pb-8 min-h-[calc(100vh-160px)]" style={{animation:"fadeIn .18s ease-out"}}>
    <div className="mx-auto max-w-[1480px] bg-white border border-slate-200 rounded-[22px] shadow-mega p-7 xl:p-11 max-h-[calc(100vh-190px)] overflow-y-auto">
      <div className="flex justify-between items-start mb-8"><div><Link href={`/${active}`} className="text-2xl font-bold hover:text-flame inline-flex items-center gap-2">{menus[active].title}<ArrowRight className="h-5 w-5 text-flame"/></Link><p className="mt-2 text-sm text-slate-500">{menus[active].subtitle}</p></div><button onClick={()=>setActive(null)} aria-label="Close dropdown" className="p-2 rounded hover:bg-slate-100"><X className="h-5 w-5"/></button></div>
      <div className={`grid gap-7 xl:gap-10 ${active==="platform"?"grid-cols-4":"grid-cols-3"}`}>{menus[active].sections.map(section=><section key={section.heading}><h3 className="text-sm text-slate-500 mb-7">{section.heading}</h3><div className="space-y-6">{section.items.map(item=>{const Icon=item.icon;return <Link key={item.slug} href={`/${active}/${item.slug}`} className="group flex items-start gap-3 rounded-md -m-1 p-1 hover:bg-[#eef7fc] transition-colors"><Icon aria-hidden className="h-7 w-7 shrink-0 text-[#0878bc]" strokeWidth={1.5}/><span><strong className="block text-[15px] text-black group-hover:text-flame mb-1">{item.title}</strong><span className="block text-xs leading-relaxed text-slate-600">{item.description}</span></span></Link>})}</div></section>)}</div>
      <div className="mt-9 border-t pt-5 text-xs text-slate-500">{active==="platform"?"Security categories shown as proposed capabilities for BCS, not confirmed products or a CrowdStrike affiliation.":"Explore BCS capabilities. Contact the company for service scope and availability."}</div>
    </div>
   </div>}
  {mobile&&<div className="lg:hidden absolute top-full inset-x-0 max-h-[78vh] overflow-y-auto bg-white border-t shadow-mega p-5"><div className="space-y-2">{menuKeys.map(key=><div key={key}><button onClick={()=>setActive(active===key?null:key)} className="w-full py-3 flex items-center justify-between font-semibold">{menus[key].title}<ChevronDown className={`h-4 w-4 ${active===key?"rotate-180":""}`}/></button>{active===key&&<div className="pl-3 pb-4 space-y-4">{menus[key].sections.map(section=><section key={section.heading}><h3 className="text-xs text-slate-500 my-2 uppercase tracking-wider">{section.heading}</h3>{section.items.map(item=><Link key={item.slug} href={`/${key}/${item.slug}`} className="block py-2.5 text-sm font-medium">{item.title}</Link>)}</section>)}</div>}</div>)}<a className="block py-3 font-semibold" href="https://budgetreecs.com/" target="_blank" rel="noreferrer">Official BCS website <ExternalLink className="inline h-4 w-4"/></a></div></div>}
 </header>;
}
