"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";

export default function GallerySection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-maroon-800">
            Customer Gallery
          </h2>
          <div className="w-20 h-1 bg-maroon-800 mx-auto mt-3 rounded-full" />
        </motion.div>

        <div className="masonry-grid">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="masonry-item group"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
