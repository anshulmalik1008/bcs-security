"use client";
import {useEffect,useState} from "react";
import {Moon,Sun} from "lucide-react";
type Theme="light"|"dark";
const STORE_KEY="bcs-theme";
export default function ThemeToggle(){
 const [theme,setTheme]=useState<Theme>("light");
 useEffect(()=>{const current=document.documentElement.getAttribute("data-theme");setTheme(current==="dark"?"dark":"light")},[]);
 const toggle=()=>{const next=theme==="dark"?"light":"dark";setTheme(next);document.documentElement.setAttribute("data-theme",next);try{window.localStorage.setItem(STORE_KEY,next)}catch{}};
 return <button type="button" onClick={toggle} aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} title={theme==="dark"?"Light mode":"Dark mode"} className="bcs-theme-toggle inline-flex items-center justify-center rounded-full p-2.5 border border-green-100 hover:bg-green-50 transition-all" suppressHydrationWarning>{theme==="dark"?<Sun className="w-5 h-5 text-amber-300"/>:<Moon className="w-5 h-5 text-green-800"/>}</button>;
}
