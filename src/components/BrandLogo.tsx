import Image from "next/image";
import Link from "next/link";
export default function BrandLogo({compact=false}:{compact?:boolean}){
 return <Link href="/" aria-label="BCS — Budgetree Consultancy Services home" className="inline-flex shrink-0 items-center">
   <Image src="/brand/bcs-logo.webp" alt="BCS — Budgetree Consultancy Services" width={compact?176:225} height={compact?72:91} priority className={compact?"w-[176px] h-auto":"w-[176px] sm:w-[215px] h-auto"} sizes="(max-width:640px) 176px, 215px"/>
 </Link>;
}
