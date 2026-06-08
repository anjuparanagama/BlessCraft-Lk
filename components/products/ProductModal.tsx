"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
}: ProductModalProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setQuantity(1);
    onClose();
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid sm:grid-cols-2 gap-0">
              <div className="aspect-square overflow-hidden  rounded-t-2xl sm:rounded-tr-none">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-fit h-fit object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-xs font-medium text-maroon-800 bg-maroon-50 px-3 py-1 rounded-full w-fit">
                  {product.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mt-3">
                  {product.name}
                </h3>
                <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                  {product.description}
                </p>
                <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                  Measurments: Height : {product.height} Width :{" "}
                  {product.width}{" "}
                </p>
                <p className="text-2xl font-bold text-maroon-800 mt-4">
                  Rs. {product.price.toLocaleString()}
                </p>

                <div className="flex items-center gap-3 mt-6">
                  <span className="text-sm text-gray-500">Qty:</span>
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-gray-50 transition-colors rounded-l-lg"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-2 text-sm font-medium min-w-[40px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-gray-50 transition-colors rounded-r-lg"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {product.isAvailable ? (
                  <button
                    onClick={handleAddToCart}
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-maroon-800 hover:bg-maroon-900 text-white py-3 px-6 rounded-xl font-medium transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add To Cart
                  </button>
                ) : (
                  <p className="mt-6 w-full flex items-center justify-center gap-2 bg-gray-300 text-gray-600 py-3 px-6 rounded-xl font-medium">
                    Coming Soon
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
