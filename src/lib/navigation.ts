import type { LucideIcon } from "lucide-react";
import { UsersRound, BriefcaseBusiness, Handshake, WalletCards, ChartNoAxesCombined, Layers, CodeXml, Database, ShieldCheck, ClipboardCheck, Calculator, Landmark, UserRoundSearch, Building2, FileCheck, Network, Cpu, Workflow, CloudCog } from "lucide-react";
export type MenuItem = { title: string; description: string; slug: string; icon: LucideIcon; };
export type MenuSection = { heading: string; items: MenuItem[]; };
export type MenuKey = "platform" | "solutions";
export const menus: Record<MenuKey,{title:string;subtitle:string;sections:MenuSection[]}> = {
 platform: { title: "Platform", subtitle: "Capabilities that help businesses move forward.", sections: [
  {heading:"People & Workforce",items:[
   {title:"Staffing Services",description:"Flexible workforce support to help you source and manage talent.",slug:"staffing-services",icon:UsersRound},
   {title:"Recruitment Solutions",description:"Specialist recruitment expertise for growing organizations.",slug:"recruitment-solutions",icon:UserRoundSearch},
   {title:"Payroll Solutions",description:"End-to-end payroll services with dedicated operational support.",slug:"payroll-solutions",icon:WalletCards},
   {title:"Workforce Consulting",description:"Better workforce strategy from attraction to retention.",slug:"workforce-consulting",icon:BriefcaseBusiness},
  ]},
  {heading:"Technology & Intelligence",items:[
   {title:"Software Development",description:"Custom software development built for business needs.",slug:"software-development",icon:CodeXml},
   {title:"Data Analytics",description:"Turn complex information into actionable insight.",slug:"data-analytics",icon:ChartNoAxesCombined},
   {title:"Business Intelligence",description:"Data-driven reporting and smarter decisions.",slug:"business-intelligence",icon:Database},
   {title:"Technology Consulting",description:"Connect expertise, capabilities and technology.",slug:"technology-consulting",icon:Cpu},
  ]},
  {heading:"Finance & Advisory",items:[
   {title:"Taxation & Finance",description:"Financial expertise and taxation consultation.",slug:"taxation-finance",icon:Calculator},
   {title:"Audit & Compliance",description:"Practical audit and compliance support.",slug:"audit-compliance",icon:ClipboardCheck},
   {title:"Business Consultancy",description:"Guidance to navigate business challenges.",slug:"business-consultancy",icon:Handshake},
   {title:"Business Operations",description:"Integrated support that helps teams work efficiently.",slug:"business-operations",icon:Layers}
  ]}
 ]},
 solutions:{title:"Solutions",subtitle:"Business-focused services across your most important priorities.",sections:[
  {heading:"Talent Solutions",items:[
   {title:"Permanent Recruitment",description:"Find long-term talent for strategic roles.",slug:"permanent-recruitment",icon:UserRoundSearch},
   {title:"Temporary Recruitment",description:"Flexible hiring for evolving workforce requirements.",slug:"temporary-recruitment",icon:UsersRound},
   {title:"Recruitment Process Outsourcing",description:"RPO support across the recruitment lifecycle.",slug:"recruitment-process-outsourcing",icon:Workflow},
   {title:"Payroll Outsourcing",description:"Simplify payroll administration for your workforce.",slug:"payroll-outsourcing",icon:WalletCards}
  ]},
  {heading:"Business Solutions",items:[
   {title:"Business Intelligence",description:"Make informed decisions with relevant insight.",slug:"business-intelligence",icon:ChartNoAxesCombined},
   {title:"Tax Consultation",description:"Tax-focused guidance for businesses.",slug:"tax-consultation",icon:Landmark},
   {title:"Audit & Compliance Support",description:"Support for audit and compliance activities.",slug:"audit-compliance-support",icon:FileCheck},
   {title:"Business Consulting",description:"Move from operational challenges to clear plans.",slug:"business-consulting",icon:Building2}
  ]},
  {heading:"Technology Solutions",items:[
   {title:"Software Development",description:"Build adaptable digital business solutions.",slug:"software-development",icon:CodeXml},
   {title:"Data Analytics",description:"Find useful signals in business information.",slug:"data-analytics",icon:Database},
   {title:"Technology Integration",description:"Bring people, processes and systems together.",slug:"technology-integration",icon:Network},
   {title:"Digital Transformation",description:"Explore technology-enabled process improvement.",slug:"digital-transformation",icon:CloudCog}
  ]}
 ]}
};
export const findItem = (slug:string): {item:MenuItem;group:MenuKey}|undefined => {
 for(const group of ["platform","solutions"] as const) for(const section of menus[group].sections){
  const item=section.items.find(item=>item.slug===slug);
  if(item)return {item,group};
 }
 return undefined;
};
