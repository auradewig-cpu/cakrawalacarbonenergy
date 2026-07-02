import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: Phone,
    label: "Telepon / WhatsApp",
    value: "+62 812-3456-7890",
    href: "tel:+6281234567890",
    color: "#2E86AB",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@cakrawalacarbon.co.id",
    href: "mailto:info@cakrawalacarbon.co.id",
    color: "#E8943A",
  },
  {
    icon: MapPin,
    label: "Alamat Kantor",
    value: "Jakarta Selatan, DKI Jakarta, Indonesia",
    href: "#",
    color: "#2E86AB",
  },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1.5px solid rgba(15,40,65,0.12)",
    fontSize: "14px",
    color: "#0F2841",
    background: "#F8F9FB",
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  };

  return (
    <section
      id="kontak"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0C233C 0%, #1A4E72 100%)" }}
    >
      {/* Decorative */}
      <div
        className="absolute top-0 left-0 opacity-10 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, #F5B942 0%, transparent 70%)",
          transform: "translate(-40%, -40%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 opacity-10 pointer-events-none"
        style={{
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #2E86AB 0%, transparent 70%)",
          transform: "translate(40%, 40%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(245,185,66,0.15)", border: "1px solid rgba(245,185,66,0.3)" }}
          >
            <span style={{ color: "#F5B942", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>
              HUBUNGI KAMI
            </span>
          </div>
          <h2
            style={{
              color: "white",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: "12px",
            }}
          >
            Siap Melayani Kebutuhan
            <span style={{ color: "#F5B942" }}> Industri Anda</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
            Hubungi kami untuk konsultasi produk, permintaan penawaran harga,
            atau informasi lebih lanjut.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-5 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-5 p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02] group"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    textDecoration: "none",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}25` }}
                  >
                    <item.icon size={22} color={item.color} />
                  </div>
                  <div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px", fontWeight: 600, marginBottom: "2px" }}>
                      {item.label}
                    </div>
                    <div style={{ color: "white", fontSize: "15px", fontWeight: 600 }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Box */}
            <div
              className="p-7 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(232,148,58,0.2), rgba(245,185,66,0.1))",
                border: "1.5px solid rgba(232,148,58,0.35)",
              }}
            >
              <h4 style={{ color: "#F5B942", fontWeight: 800, fontSize: "18px", marginBottom: "8px" }}>
                Konsultasi Gratis
              </h4>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.7 }}>
                Tim ahli kami siap membantu Anda memilih produk karbon yang paling
                sesuai dengan kebutuhan spesifik industri Anda. Tidak ada biaya
                untuk konsultasi awal.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="p-8 rounded-3xl"
              style={{
                background: "white",
                boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
              }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "rgba(46,134,171,0.1)" }}
                  >
                    <CheckCircle size={36} color="#2E86AB" />
                  </div>
                  <h3 style={{ color: "#0F2841", fontWeight: 800, fontSize: "22px", marginBottom: "8px" }}>
                    Pesan Terkirim!
                  </h3>
                  <p style={{ color: "#6A7F93", fontSize: "14px", lineHeight: 1.7 }}>
                    Terima kasih telah menghubungi kami. Tim kami akan segera
                    menghubungi Anda dalam 1×24 jam kerja.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", company: "", email: "", phone: "", message: "" }); }}
                    className="mt-6 px-6 py-2.5 rounded-full"
                    style={{ background: "#2E86AB", color: "white", fontSize: "14px", fontWeight: 600 }}
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 style={{ color: "#0F2841", fontWeight: 800, fontSize: "20px", marginBottom: "20px" }}>
                    Kirim Pesan
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label style={{ color: "#0F2841", fontSize: "13px", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                        Nama Lengkap *
                      </label>
                      <input
                        required
                        style={inputStyle}
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#2E86AB")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(15,40,65,0.12)")}
                      />
                    </div>
                    <div>
                      <label style={{ color: "#0F2841", fontSize: "13px", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                        Perusahaan *
                      </label>
                      <input
                        required
                        style={inputStyle}
                        placeholder="PT. Contoh Industri"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#2E86AB")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(15,40,65,0.12)")}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label style={{ color: "#0F2841", fontSize: "13px", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        style={inputStyle}
                        placeholder="email@perusahaan.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#2E86AB")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(15,40,65,0.12)")}
                      />
                    </div>
                    <div>
                      <label style={{ color: "#0F2841", fontSize: "13px", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                        Telepon
                      </label>
                      <input
                        style={inputStyle}
                        placeholder="+62 8xx-xxxx-xxxx"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        onFocus={(e) => (e.target.style.borderColor = "#2E86AB")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(15,40,65,0.12)")}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ color: "#0F2841", fontSize: "13px", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                      Kebutuhan / Pesan *
                    </label>
                    <textarea
                      required
                      rows={4}
                      style={{ ...inputStyle, resize: "none" }}
                      placeholder="Ceritakan kebutuhan produk karbon Anda..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "#2E86AB")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(15,40,65,0.12)")}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                    style={{
                      background: "linear-gradient(135deg, #E8943A, #F5B942)",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "15px",
                      boxShadow: "0 6px 24px rgba(232,148,58,0.38)",
                    }}
                  >
                    <Send size={18} />
                    Kirim Pesan
                  </button>
                  <p style={{ color: "#9AA8B5", fontSize: "12px", textAlign: "center" }}>
                    Kami akan merespons dalam 1×24 jam kerja
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
