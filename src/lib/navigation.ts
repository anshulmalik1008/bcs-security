import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Cloud, BrainCircuit, ScanEye, GlobeLock, DatabaseZap, Bot, Network, SearchCheck, Radar, Settings2, RadioTower, UsersRound, BriefcaseBusiness, Handshake, WalletCards, ChartNoAxesCombined, CodeXml, Database, ClipboardCheck, Calculator, Landmark, UserRoundSearch, Building2, FileCheck, Workflow, MonitorCog, HandCoins, UserCheck, ChartColumnIncreasing, BadgeCheck, Laptop } from "lucide-react";

export type MenuItem = { title: string; description: string; slug: string; icon: LucideIcon; officialUrl?: string };
export type MenuSection = { heading: string; items: MenuItem[] };
export type MenuKey = "platform" | "services" | "solutions";
export const menuKeys: MenuKey[] = ["platform", "services", "solutions"];
export const menus: Record<MenuKey,{title:string;subtitle:string;sections:MenuSection[]}> = {
 platform: { title:"Platform",subtitle:"Explore the proposed cybersecurity capability catalog for BCS. Feature availability requires confirmation.",sections:[
  {heading:"Cross-Domain Protection",items:[
   {title:"Endpoint Security",description:"Protect devices with endpoint monitoring, prevention and response.",slug:"endpoint-security",icon:MonitorCog},
   {title:"Next-Gen Identity Security",description:"Identify risky access and protect human and machine identities.",slug:"identity-security",icon:UserCheck},
   {title:"Cloud Security",description:"Assess cloud environments, workloads and configurations for threats.",slug:"cloud-security",icon:ShieldCheck},
   {title:"SaaS Security",description:"Discover SaaS applications, permissions and risky configurations.",slug:"saas-security",icon:Cloud},
  ]},
  {heading:"AI & Data Security",items:[
   {title:"AI Detection & Response",description:"Identify suspicious activity involving AI applications and services.",slug:"ai-detection-response",icon:BrainCircuit},
   {title:"AI Observability",description:"Monitor AI behavior, access patterns and operational risks.",slug:"ai-observability",icon:ScanEye},
   {title:"Secure Enterprise Browser",description:"Improve browser-level visibility and data protection.",slug:"secure-enterprise-browser",icon:GlobeLock},
   {title:"Data Security",description:"Classify sensitive information and monitor potential data exposure.",slug:"data-security",icon:DatabaseZap},
  ]},
  {heading:"Security Operations",items:[
   {title:"Next-Gen SIEM",description:"Centralize event data, detection and security investigations.",slug:"next-gen-siem",icon:ChartNoAxesCombined},
   {title:"Security Orchestration (SOAR)",description:"Coordinate workflows and automate common response actions.",slug:"security-orchestration-soar",icon:Workflow},
   {title:"AI Security Assistant",description:"Explore AI-assisted investigation and analyst workflows.",slug:"ai-security-assistant",icon:Bot},
   {title:"Security Data Pipeline",description:"Collect and route security telemetry across systems.",slug:"security-data-pipeline",icon:Network},
  ]},
  {heading:"Threat & Exposure Management",items:[
   {title:"Threat Intelligence & Hunting",description:"Research threats and investigate suspicious activity.",slug:"threat-intelligence-hunting",icon:SearchCheck},
   {title:"Exposure Management",description:"Prioritize vulnerabilities, misconfigurations and security risks.",slug:"exposure-management",icon:Radar},
   {title:"IT Automation",description:"Streamline routine IT and security operations.",slug:"it-automation",icon:Settings2},
   {title:"Industrial & IoT Security",description:"Improve visibility into connected and industrial environments.",slug:"industrial-iot-security",icon:RadioTower},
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
