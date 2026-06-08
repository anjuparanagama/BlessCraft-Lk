"use client";

import { MessageCircle, Facebook, Instagram, Mail } from "lucide-react";

export default function Footer() {
  const categoryLinks = [
    "Blessing Items",
    "Cement Decor",
    "Potti Crafts",
    "Home Decor",
    "Gift Items",
    "Custom Orders",
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Categories", href: "#categories" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer id="contact" className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <span className="font-logo text-3xl text-maroon-800">
              BlessCraft LK
            </span>
            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
              Sri Lanka&apos;s premier handmade decor brand. Crafting unique
              blessing items, cement decor, potti crafts, and personalized
              creations with love and tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div className="hidden lg:block">
            <h4 className="font-semibold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-maroon-800 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="hidden lg:block">
            <h4 className="font-semibold text-gray-800 mb-4 hidden md:block">
              Categories
            </h4>
            <ul className="space-y-2.5">
              {categoryLinks.map((cat) => (
                <li key={cat}>
                  <a
                    href="#products"
                    className="text-gray-500 hover:text-maroon-800 text-sm transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/94759066754"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-green-600 text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                +94 75 90 66 754
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-blue-600 text-sm transition-colors"
              >
                <Facebook className="w-4 h-4" />
                BlessCraft LK
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-pink-600 text-sm transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @blescraftlk
              </a>
              <a
                href="mailto:hello@blescraft.lk"
                className="flex items-center gap-3 text-gray-500 hover:text-maroon-800 text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@blescraft.lk
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 py-6">
        <p className="text-center text-gray-400 text-sm">
          &copy; 2026 BlessCraft LK. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
