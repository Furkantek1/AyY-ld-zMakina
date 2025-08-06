"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Hexagon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-md border-b border-orange-500/30 shadow-lg"
          : "bg-slate-900/95 backdrop-blur-sm border-b border-orange-500/30"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-blue-500 transform rotate-45 flex items-center justify-center transition-transform duration-300 group-hover:rotate-0">
              <Hexagon className="h-4 w-4 text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <span className="text-xl font-black text-white group-hover:text-orange-400 transition-colors duration-300">
              AYYILDIZ <span className="text-orange-500">MAKİNA</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {[
              { name: "ANA SAYFA", href: "/" },
              { name: "HAKKIMIZDA", href: "/hakkimizda" },
              { name: "HİZMETLER", href: "/hizmetlerimiz" },
              { name: "İLETİŞİM", href: "/iletisim" },
            ].map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-slate-300 hover:text-orange-400 font-semibold transition-all duration-300 relative group transform hover:-translate-y-0.5"
              >
                {item.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-blue-500 group-hover:w-full transition-all duration-500"></div>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500/50 group-hover:w-full transition-all duration-300 delay-100"></div>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:text-orange-400 transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`absolute inset-0 transition-all duration-300 ${isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`}
              />
              <X
                className={`absolute inset-0 transition-all duration-300 ${isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`}
              />
            </div>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
            isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 border-t border-slate-800">
            <div className="flex flex-col space-y-4">
              {[
                { name: "ANA SAYFA", href: "/" },
                { name: "HAKKIMIZDA", href: "/hakkimizda" },
                { name: "HİZMETLER", href: "/hizmetlerimiz" },
                { name: "İLETİŞİM", href: "/iletisim" },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className={`text-slate-300 hover:text-orange-400 font-semibold transition-all duration-300 flex items-center transform hover:translate-x-2 ${
                    isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="w-2 h-2 bg-orange-500 rotate-45 mr-3 transition-transform duration-300 hover:rotate-0"></div>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
