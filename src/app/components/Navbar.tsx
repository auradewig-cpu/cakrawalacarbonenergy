import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Produk", href: "#produk" },
  { label: "Galeri", href: "#galeri" },
  { label: "Klien", href: "#klien" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(15, 40, 65, 0.97)"
          : "rgba(15, 40, 65, 0.15)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(4px)",
        boxShadow: scrolled ? "0 2px 32px rgba(0,0,0,0.18)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18" style={{ height: "72px" }}>
        {/* Logo */}
        <button
          onClick={() => handleNav("#beranda")}
          className="flex items-center gap-3 group"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #E8943A, #F5B942)" }}
          >
            <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
              <polygon points="16,2 30,28 2,28" fill="white" opacity="0.9" />
              <polygon points="16,9 25,26 7,26" fill="rgba(255,255,255,0.3)" />
            </svg>
          </div>
          <div className="text-left">
            <div className="text-white leading-none" style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "0.02em" }}>
              CAKRAWALA
            </div>
            <div style={{ color: "#F5B942", fontSize: "10px", letterSpacing: "0.12em", fontWeight: 600 }}>
              CARBON ENERGI
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-white/80 hover:text-white transition-colors duration-200 relative group"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 rounded-full"
                style={{ background: "#E8943A" }}
              />
            </button>
          ))}
          <button
            onClick={() => handleNav("#kontak")}
            className="px-5 py-2 rounded-full text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #E8943A, #F5B942)",
              fontSize: "14px",
              fontWeight: 600,
              boxShadow: "0 4px 16px rgba(232,148,58,0.4)",
            }}
          >
            Hubungi Kami
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{ background: "rgba(15, 40, 65, 0.98)", backdropFilter: "blur(16px)" }}
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-white/80 hover:text-white text-left py-2 border-b border-white/10 transition-colors"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#kontak")}
              className="mt-2 py-3 rounded-full text-white"
              style={{ background: "linear-gradient(135deg, #E8943A, #F5B942)", fontWeight: 600 }}
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
