"use client";

import DownloadCVButton from "@/components/ui/DownloadCVButton";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { contact } from "@/lib/data";
import Link from "next/link";
import Wordmark from "@/components/ui/Wordmark";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-coal/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container-custom px-6 md:px-12 lg:px-24">
        <div className="flex justify-between items-center h-20">
          {/* Wordmark */}
          <Link href="/" className="no-underline" aria-label="Mairo Pedro, home">
            <Wordmark />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-white font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
            <DownloadCVButton className="inline-flex items-center justify-center min-w-[152px] gap-2 pl-4 pr-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-grey-1 transition-colors duration-300 no-underline" iconClassName="w-4 h-4" />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white transition-colors" aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-6 bg-coal border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-3 transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-white font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <DownloadCVButton className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold no-underline" iconClassName="w-4 h-4" />
          </div>
        )}
      </div>
    </nav>
  );
}