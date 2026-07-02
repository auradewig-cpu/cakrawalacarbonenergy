import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";

const quickLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Produk", href: "#produk" },
  { label: "Galeri", href: "#galeri" },
  { label: "Klien", href: "#klien" },
  { label: "Kontak", href: "#kontak" },
];

const products = [
  "Graphite Electrode",
  "Activated Carbon",
  "Carbon Brush",
  "Calcined Petroleum Coke",
  "Carbon Black",
];

export function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#060F1A", color: "white" }}>
      {/* CTA Banner */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #E8943A 0%, #F5B942 50%, #E8943A 100%)",
          backgroundSize: "200% 100%",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 style={{ color: "white", fontWeight: 800, fontSize: "22px", marginBottom: "6px" }}>
              Siap Bermitra dengan Kami?
            </h3>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
              Hubungi kami sekarang dan dapatkan penawaran terbaik untuk kebutuhan industri Anda.
            </p>
          </div>
          <button
            onClick={() => handleNav("#kontak")}
            className="flex-shrink-0 px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{
              background: "white",
              color: "#E8943A",
              fontWeight: 700,
              fontSize: "14px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              whiteSpace: "nowrap",
            }}
          >
            Hubungi Kami Sekarang →
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #E8943A, #F5B942)" }}
              >
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                  <polygon points="16,2 30,28 2,28" fill="white" opacity="0.9" />
                  <polygon points="16,9 25,26 7,26" fill="rgba(255,255,255,0.3)" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "14px", letterSpacing: "0.05em" }}>CAKRAWALA</div>
                <div style={{ color: "#F5B942", fontSize: "9px", letterSpacing: "0.12em", fontWeight: 600 }}>
                  CARBON ENERGI
                </div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.8, marginBottom: "20px" }}>
              Spesialis produk karbon berkualitas premium untuk keperluan industri.
              Mitra terpercaya selama lebih dari 15 tahun.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "#" },
                { Icon: Instagram, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "14px", marginBottom: "18px", letterSpacing: "0.05em" }}>
              NAVIGASI
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="transition-colors duration-200 text-left"
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#F5B942")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "14px", marginBottom: "18px", letterSpacing: "0.05em" }}>
              PRODUK
            </h4>
            <ul className="space-y-3">
              {products.map((p) => (
                <li key={p}>
                  <button
                    onClick={() => handleNav("#produk")}
                    className="transition-colors duration-200 text-left"
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#F5B942")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "14px", marginBottom: "18px", letterSpacing: "0.05em" }}>
              KONTAK
            </h4>
            <div className="space-y-4">
              {[
                { Icon: Phone, text: "+62 812-3456-7890" },
                { Icon: Mail, text: "info@cakrawalacarbon.co.id" },
                { Icon: MapPin, text: "Jakarta Selatan, Indonesia" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon size={15} color="#E8943A" style={{ marginTop: "2px", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>
            © 2024 Cakrawala Carbon Energi. Seluruh hak dilindungi.
          </p>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>
            Solusi Karbon Industri Terpercaya
          </p>
        </div>
      </div>
    </footer>
  );
}
