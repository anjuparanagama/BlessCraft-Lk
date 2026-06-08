"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
}: ProductCardProps) {
  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-44 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-800 text-sm sm:text-base line-clamp-1">
            {product.name}
          </h3>
          <p className="text-maroon-800 font-semibold mt-1 text-sm sm:text-base">
            Rs. {product.price.toLocaleString()}
          </p>
          {product.isAvailable ? (
            <button
              onClick={handleAddToCart}
              className="mt-3 w-full flex items-center justify-center gap-2 bg-maroon-800 hover:bg-maroon-900 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
            >
              <ShoppingCart className="w-4 h-4 hidden sm:block" />
              Add To Cart
            </button>
          ) : (
            <p className="mt-3 w-full flex items-center justify-center gap-2 bg-gray-300 text-gray-600 py-2 px-4 rounded-lg text-sm font-medium">
              Coming Soon
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
