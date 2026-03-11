"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Zap, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "01. Home", href: "/" },
  { name: "02. About", href: "/about" },
  { name: "03. Services", href: "/services" },
  { name: "04. Projects", href: "/projects" },
  { name: "05. Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 z-50 w-full transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-md py-4 shadow-xl border-b border-slate-100" : "bg-transparent py-8"
    )}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-primary p-2 transition-transform group-hover:scale-110">
              <Zap className="h-6 w-6 text-black" fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-xl font-black tracking-tighter uppercase leading-none",
                !scrolled && pathname === "/" ? "text-white" : "text-slate-950"
              )}>
                BP Dielektrika
              </span>
              <span className="text-[8px] font-black text-primary tracking-[0.4em] uppercase leading-tight mt-1">
                Engineering Connect
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all hover:text-primary",
                  !scrolled && pathname === "/" ? "text-white/80" : "text-slate-600",
                  pathname === link.href && "text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="pl-6">
              <Button asChild className="rounded-none bg-primary text-black hover:bg-slate-950 hover:text-white font-black text-[10px] tracking-widest transition-all">
                <Link href="/contact">START PROJECT</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Navigation Trigger */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(
                  !scrolled && pathname === "/" ? "text-white" : "text-slate-900"
                )}>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full bg-slate-950 border-slate-800 text-white p-0">
                <div className="flex flex-col h-full p-8">
                  <SheetHeader className="mb-12">
                    <SheetTitle className="flex items-center gap-2 text-white">
                      <Zap className="h-6 w-6 text-primary" />
                      <span className="text-xl font-black uppercase tracking-tighter">BP Dielektrika</span>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col gap-8">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-4xl font-black uppercase tracking-tighter hover:text-primary transition-colors",
                          pathname === link.href ? "text-primary" : "text-white"
                        )}
                      >
                        {link.name.split('. ')[1]}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto pt-12">
                    <Button asChild className="w-full h-16 rounded-none bg-primary text-black font-black text-lg tracking-widest" onClick={() => setIsOpen(false)}>
                      <Link href="/contact" className="flex items-center justify-between">
                        GET A QUOTE <ArrowRight className="w-6 h-6" />
                      </Link>
                    </Button>
                    <div className="mt-8 text-[10px] text-slate-500 font-mono">
                      <p>© 2024 Berjaya Prima Dielektrika</p>
                      <p>Industrial Hub Zone A1, West Java</p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
