"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppCTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 bg-maroon-800">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Need A Custom Handmade Creation?
          </h2>
          <p className="text-white/80 text-base sm:text-lg mb-8">
            Contact BlessCraft LK Directly On WhatsApp
          </p>
          <a
            href="https://wa.me/94771234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg font-medium transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            Chat On WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
