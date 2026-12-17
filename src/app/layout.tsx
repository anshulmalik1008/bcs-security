import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
export const metadata: Metadata = {
 title: "BCS | Cybersecurity, Technology & Business Services",
 description: "Discover BCS consultancy, staffing, payroll, data analytics, taxation, and software development services.",
 openGraph: { title: "BCS — Making the future work easy", description: "People, data, finance and technology services." }
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en"><body>{children}<SiteFooter/></body></html>;
}
