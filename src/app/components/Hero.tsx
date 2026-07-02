import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#tentang")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(12,35,60,0.88) 0%, rgba(20,65,100,0.75) 50%, rgba(40,90,120,0.6) 100%)",
        }}
      />

      {/* Animated decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: "-15%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(232,148,58,0.12) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            bottom: "-5%",
            left: "-8%",
            background: "radial-gradient(circle, rgba(46,134,171,0.15) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(232,148,58,0.2)",
              border: "1px solid rgba(232,148,58,0.4)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#F5B942" }}
            />
            <span style={{ color: "#F5B942", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em" }}>
              SOLUSI KARBON INDUSTRI TERPERCAYA
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="text-white mb-6"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Produk Karbon Premium
          <br />
          <span style={{ color: "#F5B942" }}>untuk Industri Modern</span>
        </motion.h1>

        <motion.p
          className="mx-auto mb-10"
          style={{
            color: "rgba(255,255,255,0.78)",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: 1.7,
            maxWidth: "580px",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          Cakrawala Carbon Energi menghadirkan produk karbon berkualitas tinggi
          untuk memenuhi kebutuhan industri Anda — andal, terstandar, dan
          berpengalaman.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
        >
          <button
            onClick={() => document.querySelector("#produk")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-full text-white transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #E8943A, #F5B942)",
              fontWeight: 700,
              fontSize: "15px",
              boxShadow: "0 8px 32px rgba(232,148,58,0.45)",
              letterSpacing: "0.02em",
            }}
          >
            Lihat Produk Kami
          </button>
          <button
            onClick={() => document.querySelector("#kontak")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px.5px solid rgba(255,255,255,0.35)",
              color: "white",
              fontWeight: 600,
              fontSize: "15px",
              backdropFilter: "blur(8px)",
              border: "1.5px solid rgba(255,255,255,0.35)",
            }}
          >
            Konsultasi Gratis
          </button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          {[
            { num: "15+", label: "Tahun Pengalaman" },
            { num: "200+", label: "Klien Industri" },
            { num: "99%", label: "Kepuasan Klien" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  color: "#F5B942",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "12px",
                  fontWeight: 500,
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors flex flex-col items-center gap-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span style={{ fontSize: "11px", letterSpacing: "0.1em", fontWeight: 500 }}>SCROLL</span>
        <ChevronDown size={20} />
      </motion.button>
    </section>
  );
}
