"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/categories";

interface CategoriesSectionProps {
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

export default function CategoriesSection({
  onCategorySelect,
  selectedCategory,
}: CategoriesSectionProps) {
  return (
    <section
      id="categories"
      className="py-12 sm:py-16 lg:py-20 px-4 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-maroon-800">
            Shop By Category
          </h2>
          <div className="w-20 h-1 bg-maroon-800 mx-auto mt-3 rounded-full" />
        </motion.div>
        <div className="flex flex-row justify-center items-center gap-6 sm:gap-8 lg:gap-12 ">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategorySelect(cat.name)}
              className={`relative group overflow-hidden rounded-2xl aspect-square ${
                selectedCategory === cat.name
                  ? "ring-3 ring-maroon-800 ring-offset-2"
                  : ""
              }`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-40 h-40 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center text-white font-medium text-sm sm:text-base">
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
