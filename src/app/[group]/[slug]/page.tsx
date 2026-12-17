import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { menus, menuKeys, type MenuKey } from "@/lib/navigation";
import { securityContent } from "@/lib/security-content";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Layers3, Workflow } from "lucide-react";

export function generateStaticParams(){return menuKeys.flatMap(group=>menus[group].sections.flatMap(section=>section.items.map(item=>({group,slug:item.slug}))));}
export async function generateMetadata({params}:{params:Promise<{group:string;slug:string}>}):Promise<Metadata>{const {group,slug}=await params;const g=menuKeys.find(k=>k===group);const item=g&&menus[g].sections.flatMap(s=>s.items).find(i=>i.slug===slug);return {title:item?`${item.title} | BCS`:"BCS",description:item?.description};}

export default async function DetailPage({params}:{params:Promise<{group:string;slug:string}>}){
 const {group,slug}=await params;
 if(!menuKeys.includes(group as MenuKey))notFound();
 const key=group as MenuKey, item=menus[key].sections.flatMap(s=>s.items).find(i=>i.slug===slug);
 if(!item)notFound();
 const data=key==="platform"?securityContent[slug]:undefined;
 const Icon=item.icon;
 const detail=data??{
  headline:`${item.title} that helps your business move forward.`,
  intro:`${item.description} Explore the scope, practical considerations and delivery approach for this BCS service area.`,
  capabilities:["Assess current business requirements","Define a practical delivery roadmap","Support implementation and ongoing improvement"] as [string,string,string],
  outcomes:["Greater operational clarity","A more structured approach","Better-informed decisions"] as [string,string,string],
  steps:["Discuss requirements and objectives","Review scope and priorities","Agree on next steps"] as [string,string,string]
 };
 const related=menus[key].sections.flatMap(s=>s.items).filter(i=>i.slug!==slug).slice(0,3);
 return <><SiteHeader/><main>
  <section className="relative overflow-hidden bg-gradient-to-br from-[#eefaf2] via-white to-[#e4f6e9] border-b border-slate-200">
   <div className="max-w-7xl mx-auto px-6 pt-12 pb-24">
    <Link href={`/${key}`} className="inline-flex gap-2 items-center text-sm text-slate-600 hover:text-flame"><ArrowLeft className="h-4 w-4"/> {menus[key].title}</Link>
    <div className="mt-16 grid lg:grid-cols-[1.3fr_.7fr] items-center gap-10" data-reveal>
     <div><p className="eyebrow">BCS / {menus[key].title}</p><h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">{detail.headline}</h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600">{detail.intro}</p><div className="flex flex-wrap gap-3 mt-9"><Link href="/demo" className="primary-cta">Discuss your requirements <ArrowRight className="h-4 w-4"/></Link><Link href={`/${key}`} className="secondary-cta">Explore all {menus[key].title}</Link></div></div>
     <div className="relative flex justify-center"><div className="absolute inset-8 bg-green-200/50 blur-3xl rounded-full"/><div className="relative aspect-square w-full max-w-[330px] bg-white/80 border border-green-100 rounded-[48px] rotate-[-7deg] shadow-xl flex items-center justify-center"><Icon className="w-32 h-32 text-flame" strokeWidth={1.1}/><div className="absolute bottom-7 left-8 text-sm font-bold text-slate-700">BCS • {item.title}</div></div></div>
    </div>
   </div>
  </section>
  <section className="max-w-7xl mx-auto px-6 py-20"><p className="eyebrow">What it covers</p><h2 className="section-heading">Core capabilities</h2><div className="mt-10 grid md:grid-cols-3 gap-5">{detail.capabilities.map((value,i)=><article key={value} className="p-8 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-shadow bcs-tilt-card" data-reveal><span className="text-sm font-bold text-flame">0{i+1}</span><h3 className="mt-6 text-xl font-bold">{value}</h3><p className="mt-4 text-sm text-slate-600 leading-relaxed">A foundational area to consider when evaluating {item.title.toLowerCase()} for your organization.</p></article>)}</div></section>
  <section className="bg-[#14532d] text-white"><div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12" data-reveal><div><p className="text-green-200 font-bold text-xs uppercase tracking-[.2em]">Business perspective</p><h2 className="mt-4 text-4xl font-black tracking-tight">Why this matters</h2><p className="mt-5 text-slate-300 leading-relaxed">A clear security or business strategy starts with visibility, priorities and a repeatable way to act.</p></div><div className="space-y-6">{detail.outcomes.map(o=><div key={o} className="flex gap-4 items-start"><CheckCircle2 className="text-sky-300 shrink-0"/><p className="text-lg font-medium">{o}</p></div>)}</div></div></section>
  <section className="max-w-7xl mx-auto px-6 py-20"><p className="eyebrow">Our approach</p><h2 className="section-heading">From assessment to action</h2><div className="mt-10 grid md:grid-cols-3 gap-6">{detail.steps.map((step,i)=><div className="border-l-2 border-green-500 pl-6" data-reveal key={step}><div className="text-4xl font-black text-green-200">0{i+1}</div><h3 className="mt-3 text-lg font-bold">{step}</h3></div>)}</div><p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate-500">This page describes a capability area for evaluation. Specific product integrations, performance and managed service availability should be confirmed with the BCS team.</p></section>
  <section className="bg-[#f4faf5] border-t py-20"><div className="max-w-7xl mx-auto px-6"><div className="flex justify-between items-center gap-4"><h2 className="text-3xl font-black">Explore related capabilities</h2><Link href={`/${key}`} className="text-sm text-flame font-semibold flex items-center gap-1">View all <ArrowRight className="h-4 w-4"/></Link></div><div className="grid md:grid-cols-3 gap-5 mt-9">{related.map(x=>{const I=x.icon;return <Link href={`/${key}/${x.slug}`} key={x.slug} className="bg-white border rounded-2xl p-7 hover:shadow-lg transition-shadow bcs-tilt-card" data-reveal><I className="h-8 w-8 text-flame"/><h3 className="mt-6 text-lg font-bold">{x.title}</h3><p className="mt-2 text-sm text-slate-600">{x.description}</p><ArrowRight className="mt-6 h-5 w-5"/></Link>})}</div></div></section>
  <section className="bg-white border-t"><div className="max-w-7xl mx-auto px-6 py-16 flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center"><div><h2 className="text-2xl font-black">Let's build a clearer security roadmap.</h2><p className="text-slate-600 mt-2">Connect with BCS about your goals and requirements.</p></div><Link href="/demo" className="primary-cta">Request a demo <ArrowRight className="h-4 w-4"/></Link></div></section>
 </main></>;
}
