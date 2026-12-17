import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import ScrollMotion from "@/components/ScrollMotion";
export const metadata: Metadata = {
 title: "BCS | Cybersecurity, Technology & Business Services",
 description: "Discover BCS consultancy, staffing, payroll, data analytics, taxation, and software development services.",
 openGraph: { title: "BCS — Making the future work easy", description: "People, data, finance and technology services." }
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`(function(){try{var saved=localStorage.getItem("bcs-theme");var preference=saved==="dark"||saved==="light"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",preference)}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`}} /></head><body><ScrollMotion/>{children}<SiteFooter/></body></html>;
}
