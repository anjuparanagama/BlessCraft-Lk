"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { Product } from "@/types";

interface FeaturedProductsProps {
  onViewDetails: (product: Product) => void;
}

export default function FeaturedProducts({
  onViewDetails,
}: FeaturedProductsProps) {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-maroon-800">
            Featured Products
          </h2>
          <div className="w-20 h-1 bg-maroon-800 mx-auto mt-3 rounded-full" />
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
