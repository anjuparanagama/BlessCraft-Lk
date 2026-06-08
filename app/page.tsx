"use client";

import { useState } from "react";
import { CartProvider } from "@/context/CartContext";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import BannerCarousel from "@/components/home/BannerCarousel";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategoriesSection from "@/components/home/CategoriesSection";
import LatestProducts from "@/components/home/LatestProducts";
import ProductModal from "@/components/products/ProductModal";
import CartDrawer from "@/components/cart/CartDrawer";
import AboutSection from "@/components/home/AboutSection";
import GallerySection from "@/components/home/GallerySection";
import WhatsAppCTA from "@/components/home/WhatsAppCTA";
import Footer from "@/components/layout/Footer";
import { Product } from "@/types";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white" id="home">
        <TopBar />
        <Navbar />
        <BannerCarousel />
        <FeaturedProducts onViewDetails={handleViewDetails} />
        <CategoriesSection
          onCategorySelect={setSelectedCategory}
          selectedCategory={selectedCategory}
        />
        <LatestProducts onViewDetails={handleViewDetails} />
        <AboutSection />
        <Footer />
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
