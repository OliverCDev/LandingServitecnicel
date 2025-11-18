import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

// 🔥 Imágenes Cloudinary OPTIMIZADAS
const images = [
  "https://res.cloudinary.com/ds07blcij/image/upload/f_auto,q_auto,w_1600,c_fill,g_auto/v1763486217/imagen1_r7xdzp.jpg",
  "https://res.cloudinary.com/ds07blcij/image/upload/f_auto,q_auto,w_1600,c_fill,g_auto/v1763487493/imagen2_bpcwxo.jpg",
  "https://res.cloudinary.com/ds07blcij/image/upload/f_auto,q_auto,w_1600,c_fill,g_auto/v1763487497/imagen3_imoh3k.jpg"
];

const ImageCarousel = () => {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // ⭐ PRELOAD DE TODAS LAS IMÁGENES
  useEffect(() => {
    let loadedCount = 0;

    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          setLoaded(true);
        }
      };
    });
  }, []);

  // ⭐ Carrusel comienza solo cuando TODO está cargado
  useEffect(() => {
    if (!loaded) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [loaded]);

  return (
    <div className="relative w-full h-[450px] lg:h-[520px] overflow-hidden rounded-3xl shadow-xl bg-black/10 p-2 backdrop-blur-sm">

      {/* ⭐ Skeleton mientras carga */}
      {!loaded && (
        <div className="absolute inset-0 bg-gray-700/20 animate-pulse rounded-2xl" />
      )}

      {/* ⭐ Carrusel */}
      {loaded && (
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
      )}

      {/* ⭐ Overlay profesional */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/10 pointer-events-none rounded-2xl"></div>
    </div>
  );
};

export default ImageCarousel;