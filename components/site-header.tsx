import Link from "next/link";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";

const navigation = [
  { label: "AI-systemen", href: "/diensten/" },
  { label: "Offerte-assistent", href: "/ai-offerte-assistent/" },
  { label: "Live demo", href: "/demo/" },
  { label: "Koppelingen", href: "/koppelingen/" },
  { label: "Gratis tools", href: "/gratis-tools/" },
  // Op smalle laptops alleen in de footer: anders breken de menulinks af.
  { label: "Over ons", href: "/over-ons/", wideOnly: true },
  { label: "Kennis", href: "/nieuws/", wideOnly: true }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <nav aria-label="Primaire navigatie" className="container flex min-h-[4.75rem] items-center justify-between gap-6">
        <Logo />

        <div className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navigation.map((item) => (
            <Link className={`focus-ring whitespace-nowrap px-1 py-2 text-sm font-semibold text-muted transition hover:text-blue ${item.wideOnly ? "hidden xl:block" : ""}`} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <Link className="focus-ring inline-flex items-center gap-2 whitespace-nowrap bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-dark" href="/contact/">
            Plan een gratis demo
          </Link>
        </div>

        <MobileMenu>
          <summary className="focus-ring grid h-11 w-11 cursor-pointer list-none place-items-center border border-line bg-white text-navy [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Navigatie openen</span>
            <Menu aria-hidden="true" className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 top-[calc(100%+1rem)] w-[min(20rem,calc(100vw-2rem))] border border-line bg-white p-3 shadow-card">
            <div className="grid gap-1">
              {navigation.map((item) => (
                <Link className="focus-ring px-4 py-3 text-sm font-semibold text-muted hover:bg-blue-soft hover:text-blue" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link className="focus-ring mt-2 bg-blue px-4 py-3 text-center text-sm font-bold text-white" href="/contact/">
                Plan een gratis demo
              </Link>
            </div>
          </div>
        </MobileMenu>
      </nav>
    </header>
  );
}
