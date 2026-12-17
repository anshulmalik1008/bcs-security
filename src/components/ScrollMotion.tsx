"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function ScrollMotion(){
 const pathname=usePathname();
 useEffect(()=>{
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elements=Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if(reduced||!("IntersectionObserver" in window)){elements.forEach(el=>el.classList.add("is-visible"));return}
  const obs=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target)}})},{rootMargin:"0px 0px -45px 0px",threshold:.09});
  elements.forEach(el=>obs.observe(el));
  document.documentElement.classList.add("bcs-motion-ready");
  return()=>{obs.disconnect();document.documentElement.classList.remove("bcs-motion-ready")}
 },[pathname]);
 return null;
}
