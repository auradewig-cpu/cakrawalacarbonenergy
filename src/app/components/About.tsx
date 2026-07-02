import { motion } from "motion/react";
import { ShieldCheck, Award, Truck, Users } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Kualitas Terstandar",
    desc: "Setiap produk melewati proses quality control ketat sesuai standar industri internasional.",
    color: "#2E86AB",
  },
  {
    icon: Award,
    title: "Bersertifikat",
    desc: "Produk kami bersertifikat dan telah memenuhi regulasi industri yang berlaku di Indonesia.",
    color: "#E8943A",
  },
  {
    icon: Truck,
    title: "Pengiriman Andal",
    desc: "Jaringan distribusi luas menjamin produk tiba tepat waktu ke lokasi industri Anda.",
    color: "#2E86AB",
  },
  {
    icon: Users,
    title: "Tim Ahli",
    desc: "Didukung tim spesialis karbon berpengalaman siap membantu konsultasi teknis.",
    color: "#E8943A",
  },
];

export function About() {
  return (
    <section
      id="tentang"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F4F1EC 0%, #EDF4F8 100%)" }}
    >
      {/* decorative blob */}
      <div
        className="absolute top-0 right-0 opacity-20 pointer-events-none"
        style={{
          width: 500,
          height: 500,
          borderRadius: "40% 60% 70% 30% / 50% 30% 70% 50%",
          background: "radial-gradient(circle, #2E86AB 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(46,134,171,0.12)", border: "1px solid rgba(46,134,171,0.25)" }}
            >
              <span style={{ color: "#2E86AB", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>
                TENTANG KAMI
              </span>
            </div>

            <h2
              style={{
                color: "#0F2841",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: "20px",
              }}
            >
              Spesialis Produk Karbon
              <br />
              <span style={{ color: "#2E86AB" }}>untuk Kebutuhan Industri</span>
            </h2>

            <p style={{ color: "#4A5E72", lineHeight: 1.8, marginBottom: "16px", fontSize: "15px" }}>
              Cakrawala Carbon Energi adalah perusahaan yang bergerak di bidang penjualan
              produk karbon untuk keperluan industri. Dengan pengalaman lebih dari 15 tahun,
              kami telah menjadi mitra terpercaya bagi perusahaan-perusahaan industri
              terkemuka di Indonesia.
            </p>
            <p style={{ color: "#4A5E72", lineHeight: 1.8, marginBottom: "32px", fontSize: "15px" }}>
              Fokus kami yang spesifik pada pasar industri memungkinkan kami memahami
              kebutuhan teknis klien secara mendalam dan menghadirkan solusi karbon yang
              tepat, efisien, dan bernilai tinggi.
            </p>

            <button
              onClick={() => document.querySelector("#kontak")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #0F2841, #1A4E72)",
                color: "white",
                fontWeight: 600,
                fontSize: "14px",
                boxShadow: "0 6px 24px rgba(15,40,65,0.28)",
              }}
            >
              Pelajari Lebih Lanjut →
            </button>
          </motion.div>

          {/* Right: Pillars Grid */}
          <div className="grid grid-cols-2 gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative"
              >
                <div
                  className="p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default"
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: `${p.color}18` }}
                  >
                    <p.icon size={22} color={p.color} />
                  </div>
                  <h4
                    style={{
                      color: "#0F2841",
                      fontWeight: 700,
                      fontSize: "14px",
                      marginBottom: "8px",
                    }}
                  >
                    {p.title}
                  </h4>
                  <p style={{ color: "#6A7F93", fontSize: "13px", lineHeight: 1.65 }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
