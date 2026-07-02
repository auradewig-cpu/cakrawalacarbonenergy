import { motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";

const galleryItems = [
  {
    url: "https://images.unsplash.com/photo-1758563920442-280b4e7afe7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Carbon Fiber Texture",
    category: "Material",
  },
  {
    url: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Fasilitas Industri",
    category: "Fasilitas",
  },
  {
    url: "https://images.unsplash.com/photo-1637004732258-4b792ce8f474?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Tekstur Karbon",
    category: "Material",
  },
  {
    url: "https://images.unsplash.com/photo-1560713269-4e9527797b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Karbon Aktif",
    category: "Produk",
  },
  {
    url: "https://images.unsplash.com/photo-1474674556023-efef886fa147?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Tim Lapangan",
    category: "Tim",
  },
  {
    url: "https://images.unsplash.com/photo-1534259434801-e3d2427ae102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Carbon Black",
    category: "Produk",
  },
];

export function Gallery() {
  const [active, setActive] = useState<null | typeof galleryItems[0]>(null);

  return (
    <section
      id="galeri"
      className="py-24 relative overflow-hidden"
      style={{ background: "#0F2841" }}
    >
      {/* Decorative */}
      <div
        className="absolute top-0 right-0 opacity-10 pointer-events-none"
        style={{
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, #2E86AB 0%, transparent 70%)",
          transform: "translate(40%, -40%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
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
              GALERI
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
            Produk & Fasilitas Kami
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
            Melihat lebih dekat kualitas produk dan fasilitas operasional kami yang profesional.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group cursor-pointer overflow-hidden ${
                i === 0 ? "md:row-span-2" : ""
              }`}
              style={{
                borderRadius: "20px",
                aspectRatio: i === 0 ? undefined : "4/3",
                height: i === 0 ? "100%" : undefined,
                minHeight: i === 0 ? "360px" : undefined,
              }}
              onClick={() => setActive(item)}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex items-end p-5"
                style={{
                  background: "linear-gradient(to top, rgba(15,40,65,0.85), transparent)",
                }}
              >
                <div>
                  <div
                    className="text-xs font-semibold mb-1"
                    style={{ color: "#F5B942", letterSpacing: "0.08em" }}
                  >
                    {item.category}
                  </div>
                  <div className="text-white font-bold">{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(5,15,30,0.95)" }}
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white"
            onClick={() => setActive(null)}
          >
            <X size={28} />
          </button>
          <div
            className="relative max-w-3xl w-full"
            style={{ borderRadius: "24px", overflow: "hidden" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.url.replace("w=800", "w=1200")}
              alt={active.title}
              className="w-full"
              style={{ maxHeight: "80vh", objectFit: "contain" }}
            />
            <div
              className="px-6 py-4"
              style={{ background: "#0F2841" }}
            >
              <div style={{ color: "#F5B942", fontSize: "12px", fontWeight: 700 }}>{active.category}</div>
              <div style={{ color: "white", fontSize: "18px", fontWeight: 700 }}>{active.title}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
