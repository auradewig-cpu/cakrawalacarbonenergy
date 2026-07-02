import { motion } from "motion/react";
import { Star } from "lucide-react";

const sectors = [
  "Industri Baja & Logam",
  "Pengolahan Air",
  "Petrokimia",
  "Aluminium Smelter",
  "Pembangkit Listrik",
  "Manufaktur",
  "Smelting & Refining",
  "Industri Kimia",
];

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Procurement Manager",
    company: "PT. Baja Nusantara",
    text: "Graphite electrode dari Cakrawala Carbon Energi kualitasnya konsisten dan pengiriman selalu tepat waktu. Kami sudah bermitra lebih dari 5 tahun.",
    rating: 5,
  },
  {
    name: "Sari Dewi",
    role: "Plant Manager",
    company: "PT. Wahana Kimia",
    text: "Activated carbon yang mereka sediakan memiliki spesifikasi yang tepat untuk kebutuhan pengolahan air limbah kami. Sangat profesional dan responsif.",
    rating: 5,
  },
  {
    name: "Ahmad Fauzi",
    role: "Technical Director",
    company: "PT. Smelting Indonesia",
    text: "Produk CPC mereka memenuhi standar internasional yang kami butuhkan. Tim teknis mereka sangat membantu dalam proses procurement.",
    rating: 5,
  },
];

export function Clients() {
  return (
    <section
      id="klien"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F4F1EC 0%, #EDF4F8 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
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
            style={{ background: "rgba(46,134,171,0.12)", border: "1px solid rgba(46,134,171,0.25)" }}
          >
            <span style={{ color: "#2E86AB", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>
              KLIEN & TESTIMONI
            </span>
          </div>
          <h2
            style={{
              color: "#0F2841",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: "12px",
            }}
          >
            Dipercaya oleh Industri
            <span style={{ color: "#2E86AB" }}> Terkemuka</span>
          </h2>
          <p style={{ color: "#6A7F93", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
            Kami telah melayani berbagai segmen industri dan membangun kepercayaan
            melalui kualitas produk yang konsisten.
          </p>
        </motion.div>

        {/* Sector Tags */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {sectors.map((sector, i) => (
            <motion.div
              key={sector}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-md"
              style={{
                background: "white",
                border: "1.5px solid rgba(46,134,171,0.2)",
                color: "#0F2841",
                fontSize: "13px",
                fontWeight: 600,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                cursor: "default",
              }}
            >
              {sector}
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div
                className="p-7 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "white",
                  borderRadius: "24px",
                  boxShadow: "0 6px 28px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Quote decoration */}
                <div
                  className="absolute top-4 right-5"
                  style={{ color: "#EDF4F8", fontSize: "80px", fontFamily: "Georgia", lineHeight: 1, fontWeight: 900, userSelect: "none" }}
                >
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array(t.rating).fill(0).map((_, si) => (
                    <Star key={si} size={15} fill="#F5B942" color="#F5B942" />
                  ))}
                </div>

                <p style={{ color: "#5A6F82", fontSize: "14px", lineHeight: 1.8, marginBottom: "20px", position: "relative" }}>
                  "{t.text}"
                </p>

                <div
                  className="flex items-center gap-3 pt-5"
                  style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #2E86AB, #1A5A7E)",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "15px",
                    }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ color: "#0F2841", fontWeight: 700, fontSize: "14px" }}>{t.name}</div>
                    <div style={{ color: "#6A7F93", fontSize: "12px" }}>{t.role}, {t.company}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
