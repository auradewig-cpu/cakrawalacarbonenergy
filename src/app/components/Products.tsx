import { motion } from "motion/react";
import { ArrowRight, Zap, Droplets, Settings, Flame } from "lucide-react";

const products = [
  {
    icon: Zap,
    name: "Graphite Electrode",
    category: "Elektroda Industri",
    desc: "Elektroda grafit berkualitas tinggi untuk kebutuhan Electric Arc Furnace (EAF) dan industri peleburan logam. Tersedia dalam berbagai ukuran diameter.",
    specs: ["Diameter: 200–700 mm", "Grade: RP / HP / UHP", "Resistivity rendah"],
    color: "#2E86AB",
    badge: "Best Seller",
  },
  {
    icon: Droplets,
    name: "Activated Carbon",
    category: "Karbon Aktif",
    desc: "Karbon aktif untuk pengolahan air, pemurnian udara, dan proses industri kimia. Daya serap tinggi dengan luas permukaan optimal.",
    specs: ["Iodine Number: 800–1200 mg/g", "Bentuk: Powder / Granular / Pellet", "Sertifikasi ASTM"],
    color: "#E8943A",
    badge: "Populer",
  },
  {
    icon: Settings,
    name: "Carbon Brush",
    category: "Sikat Karbon",
    desc: "Carbon brush presisi tinggi untuk motor listrik, generator, dan mesin industri. Menjamin konduktivitas optimal dan umur pakai yang panjang.",
    specs: ["Material: EG / Metal-graphite", "Tegangan: Up to 1000V", "Kustomisasi dimensi"],
    color: "#2E86AB",
    badge: null,
  },
  {
    icon: Flame,
    name: "Calcined Petroleum Coke",
    category: "Petroleum Coke",
    desc: "CPC berkadar sulfur rendah untuk industri aluminium, baja, dan titanium dioksida. Memenuhi standar kualitas internasional.",
    specs: ["Sulfur: < 0.5%", "Kadar Abu: < 0.5%", "Bulk Density tinggi"],
    color: "#E8943A",
    badge: "Unggulan",
  },
];

export function Products() {
  return (
    <section
      id="produk"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #EDF4F8 0%, #F4F1EC 100%)" }}
    >
      {/* Decorative */}
      <div
        className="absolute bottom-0 left-0 opacity-10 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          background: "radial-gradient(circle, #E8943A 0%, transparent 70%)",
          transform: "translate(-40%, 40%)",
        }}
      />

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
            style={{ background: "rgba(232,148,58,0.12)", border: "1px solid rgba(232,148,58,0.3)" }}
          >
            <span style={{ color: "#E8943A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em" }}>
              PRODUK UNGGULAN
            </span>
          </div>
          <h2
            style={{
              color: "#0F2841",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: "16px",
            }}
          >
            Solusi Karbon untuk
            <span style={{ color: "#E8943A" }}> Berbagai Industri</span>
          </h2>
          <p style={{ color: "#6A7F93", fontSize: "15px", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Kami menyediakan produk karbon berkualitas premium yang telah dipercaya oleh
            ratusan perusahaan industri di seluruh Indonesia.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 gap-7">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-default"
            >
              <div
                className="relative p-7 h-full transition-all duration-400 group-hover:-translate-y-2 group-hover:shadow-2xl"
                style={{
                  background: "white",
                  borderRadius: "24px",
                  boxShadow: "0 6px 32px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  overflow: "hidden",
                }}
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${product.color}, ${product.color}88)` }}
                />

                {/* Badge */}
                {product.badge && (
                  <div
                    className="absolute top-5 right-5 px-3 py-1 rounded-full"
                    style={{
                      background: product.color === "#E8943A" ? "rgba(232,148,58,0.12)" : "rgba(46,134,171,0.12)",
                      color: product.color,
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {product.badge}
                  </div>
                )}

                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${product.color}15` }}
                  >
                    <product.icon size={26} color={product.color} />
                  </div>
                  <div>
                    <div style={{ color: product.color, fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "3px" }}>
                      {product.category}
                    </div>
                    <h3 style={{ color: "#0F2841", fontSize: "20px", fontWeight: 800, lineHeight: 1.2 }}>
                      {product.name}
                    </h3>
                  </div>
                </div>

                <p style={{ color: "#5A6F82", fontSize: "14px", lineHeight: 1.75, marginBottom: "20px" }}>
                  {product.desc}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 rounded-full"
                      style={{
                        background: "#F4F1EC",
                        color: "#5A6F82",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector("#kontak")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex items-center gap-2 transition-all duration-200 group/btn"
                  style={{ color: product.color, fontSize: "14px", fontWeight: 600 }}
                >
                  <span>Minta Penawaran</span>
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-1 transition-transform duration-200"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
