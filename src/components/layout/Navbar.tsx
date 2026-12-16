// navbar file for the FixMate application
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Wrench, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

// Navbar component to render the navigation bar
export default function Navbar(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string)=> {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return(
    <header className = "sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav
        className = "mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label = "Main navigation">

        {/* logo */}
        <Link
          href = "/"
          onClick = {() => setIsMenuOpen(false)}
          className = "flex items-center gap-2.5">
          <span className = "flex h-11 w-11 items-center justify-center rounded-xl bg-[#12B8A6] text-white">
            <Wrench size = {23} strokeWidth= {2.5}/>
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-[#10233F]">
            Fix<span className="text-[#12B8A6]">Mate</span>
          </span>

        </Link>

        {/* desktop navigation */}
        <div className = "hidden items-center gap-9 md:flex">
          {navLinks.map((link)=> (
            <Link
              key = {link.href}
              href = {link.href}
              aria-current = {isActive(link.href) ? "page" : undefined}
              className = {`text-sm font-semibold transition-colors ${
                isActive(link.href)
                  ? "text-[#12B8A6]"
                  : "text-slate-600 hover:text-[#12B8A6]"
              }`}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* desktop authentication buttons */}
        <div className = "hidden items-center gap-4 md:flex">
          <Link
            href = "/sign-in"
            className = "text-sm font-semibold text-[#10233F] hover:text-[#12B8A6]">
            Sign In
          </Link>

          <Link
            href = "/sign-up"
            className ="inline-flex items-center gap-2 rounded-xl bg-[#10233F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#12B8A6]">
            Sign Up
            <ArrowUpRight size={17}/>
          </Link>
        </div>

        {/* mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#10233F] md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation">
        {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}
        </button>
      </nav>

      {/* mobile navigation */}
      {isMenuOpen && (
        <div
          id = "mobile-navigation"
          className = "border-t border-slate-100 bg-white px-5 pb-6 pt-4 md:hidden"
        >
          <div className = "flex flex-col gap-2">
            {navLinks.map((link)=>(
              <Link
                key = {link.href}
                href = {link.href}
                onClick = {() => setIsMenuOpen(false)}
                aria-current = {isActive(link.href) ? "page" : undefined}
                className = {`rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive(link.href)
                    ? "bg-teal-50 text-[#12B8A6]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}>
                {link.name}
              </Link>
            ))}

            <div className = "my-3 border-t border-slate-100"/>

            <Link
              href = "/sign-in"
              onClick = {()=> setIsMenuOpen(false)}
              className = "rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-[#10233F]"
            >
              Sign In
            </Link>

            <Link
              href = "/sign-up"
              onClick = {()=> setIsMenuOpen(false)}
              className = "rounded-lg bg-[#10233F] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
