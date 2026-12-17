import type { LucideIcon } from "lucide-react";
import { UsersRound, BriefcaseBusiness, Handshake, WalletCards, ChartNoAxesCombined, CodeXml, Database, ClipboardCheck, Calculator, Landmark, UserRoundSearch, Building2, FileCheck, Workflow, MonitorCog, HandCoins, UserCheck, ChartColumnIncreasing, BadgeCheck, Laptop } from "lucide-react";

export type MenuItem = { title: string; description: string; slug: string; icon: LucideIcon; officialUrl?: string };
export type MenuSection = { heading: string; items: MenuItem[] };
export type MenuKey = "platform" | "services" | "solutions";
export const menuKeys: MenuKey[] = ["platform", "services", "solutions"];
export const menus: Record<MenuKey,{title:string;subtitle:string;sections:MenuSection[]}> = {
 platform: { title:"Platform",subtitle:"One connected view of the people, business and technology capabilities at BCS.",sections:[
  {heading:"People & Talent",items:[
   {title:"Workforce Management",description:"Supporting businesses throughout the talent lifecycle.",slug:"workforce-management",icon:UsersRound,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Recruitment & Staffing",description:"Access flexible talent sourcing and staffing support.",slug:"recruitment-staffing",icon:UserRoundSearch,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Payroll Management",description:"Practical, end-to-end payrolling support.",slug:"payroll-management",icon:WalletCards},
  ]},
  {heading:"Data & Technology",items:[
   {title:"Data Analytics",description:"Understand business data and reveal actionable insights.",slug:"data-analytics",icon:ChartNoAxesCombined,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"Business Intelligence",description:"Use data to support informed business decisions.",slug:"business-intelligence",icon:Database,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"Software Development",description:"Explore digital solutions tailored to business needs.",slug:"software-development",icon:CodeXml,officialUrl:"https://budgetreecs.com/software-development/"},
  ]},
  {heading:"Business Operations",items:[
   {title:"Consultancy",description:"Get expert guidance on challenges and new initiatives.",slug:"consultancy",icon:Handshake,officialUrl:"https://budgetreecs.com/consultancy/"},
   {title:"Finance & Taxation",description:"Connect with finance and taxation expertise.",slug:"finance-taxation",icon:Calculator},
   {title:"Audit & Compliance",description:"Discover support for audit and compliance processes.",slug:"audit-compliance",icon:ClipboardCheck},
  ]}
 ]},
 services:{title:"Services",subtitle:"Explore the services presented by Budgetree Corporate Services.",sections:[
  {heading:"Workforce Services",items:[
   {title:"Recruitment Solutions",description:"Specialist support in finding talent and growing your team.",slug:"recruitment-solutions",icon:UserRoundSearch,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Staffing Services",description:"Workforce sourcing and staffing capabilities for businesses.",slug:"staffing-services",icon:UsersRound,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Payroll Solutions",description:"Dedicated end-to-end payroll services.",slug:"payroll-solutions",icon:WalletCards},
  ]},
  {heading:"Technology Services",items:[
   {title:"Data Analytics",description:"Find insights in your data and make better decisions.",slug:"data-analytics",icon:ChartColumnIncreasing,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"BI & Data Analyst",description:"Business intelligence and data-analyst expertise.",slug:"bi-data-analyst",icon:Database,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"Software Development",description:"Software development services for business requirements.",slug:"software-development",icon:Laptop,officialUrl:"https://budgetreecs.com/software-development/"},
  ]},
  {heading:"Consulting & Finance",items:[
   {title:"Consultancy",description:"Guidance, capabilities and expertise to move ahead.",slug:"consultancy",icon:BriefcaseBusiness,officialUrl:"https://budgetreecs.com/consultancy/"},
   {title:"Taxation & Finance",description:"Business-focused taxation and finance consultation.",slug:"taxation-finance",icon:HandCoins},
  ]}
 ]},
 solutions:{title:"Solutions",subtitle:"Focused solutions for recruitment, intelligence and business needs.",sections:[
  {heading:"Recruitment Solutions",items:[
   {title:"Permanent Recruitment",description:"Support for finding long-term employees.",slug:"permanent-recruitment",icon:UserCheck,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Temporary Recruitment",description:"Flexible talent solutions for evolving demands.",slug:"temporary-recruitment",icon:UsersRound,officialUrl:"https://budgetreecs.com/staffing/"},
   {title:"Recruitment Process Outsourcing (RPO)",description:"Recruitment process support from external specialists.",slug:"recruitment-process-outsourcing",icon:Workflow,officialUrl:"https://budgetreecs.com/staffing/"},
  ]},
  {heading:"Financial Solutions",items:[
   {title:"Tax Consultation",description:"Tax expertise for relevant business needs.",slug:"tax-consultation",icon:Landmark},
   {title:"Audit & Compliance Support",description:"Support for business audit and compliance activities.",slug:"audit-compliance-support",icon:FileCheck},
   {title:"Payroll Solutions",description:"Reduce administrative complexity across payroll operations.",slug:"payroll-solutions",icon:BadgeCheck},
  ]},
  {heading:"Technology Solutions",items:[
   {title:"Business Intelligence",description:"Turn information into decision-ready business insight.",slug:"business-intelligence",icon:ChartNoAxesCombined,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"Data Analytics",description:"Analyze data for trends, patterns and opportunity.",slug:"data-analytics",icon:Database,officialUrl:"https://budgetreecs.com/data-analytics/"},
   {title:"Software Development",description:"Explore software solutions for operational challenges.",slug:"software-development",icon:MonitorCog,officialUrl:"https://budgetreecs.com/software-development/"},
  ]}
 ]}
};
export function getMenuItem(group:MenuKey,slug:string){return menus[group].sections.flatMap(section=>section.items).find(item=>item.slug===slug)}
