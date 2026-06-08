"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-maroon-800">
            About BlessCraft LK
          </h2>
          <div className="w-20 h-1 bg-maroon-800 mx-auto mt-3 rounded-full" />
        </motion.div>

        {/* First Row - Image Left, Text Right */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="/aboutone.jpg"
              alt="Handmade craftsmanship"
              className="w-full h-[300px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-2xl sm:text-3xl text-maroon-800 mb-4">
              Crafted With Love & Tradition
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              BlessCraft LK is a Sri Lankan handmade decor brand born from a
              deep passion for traditional craftsmanship. Every piece we create
              tells a story of Sri Lankan creativity and artistic heritage,
              blending time-honored techniques with contemporary design.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From blessing items that carry spiritual significance to cement
              art that redefines modern home aesthetics, our collection
              celebrates the art of making things by hand, with care, purpose,
              and love.
            </p>
          </motion.div>
        </div>

        {/* Second Row - Text Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:order-1"
          >
            <h3 className="font-heading text-2xl sm:text-3xl text-maroon-800 mb-4">
              Cement Art & Potti Masterpieces
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our cement decor collection transforms raw materials into stunning
              works of art. Each planter, vase, and decorative piece is
              hand-molded and finished with meticulous attention to texture and
              form.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The potti craft tradition comes alive in our woven creations,
              where skilled artisans shape natural fibers into beautiful and
              functional pieces that honor Sri Lanka&apos;s rich craft heritage.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl md:order-2"
          >
            <img
              src="/abouttwo.jfif"
              alt="Cement art collection"
              className="w-full h-[300px] sm:h-[400px] object-cover sm:block hidden hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Third Row - Image Left, Text Right */}
        {/* <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238f760?w=700&h=500&fit=crop"
              alt="Personalized creations"
              className="w-full h-[300px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-2xl sm:text-3xl text-maroon-800 mb-4">
              Personalized Creations Just For You
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We believe every home deserves something unique. Our custom
              handmade service lets you collaborate with our artisans to create
              one-of-a-kind pieces that perfectly match your vision and space.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether it&apos;s a personalized gift for someone special, a
              custom name plaque, or a unique decor piece, we pour the same
              premium quality and heartfelt dedication into every creation.
            </p>
          </motion.div>
        </div> */}
      </div>
    </section>
  );
}
