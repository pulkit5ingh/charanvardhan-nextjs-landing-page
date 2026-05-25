'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/app/lib/motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="p-10 rounded-3xl shadow-2xl border border-gold/20 bg-linear-to-b from-white to-orange-50"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.h3
            variants={fadeUp}
            className="font-heading text-5xl font-bold text-center mb-8"
          >
            Connect With Us
          </motion.h3>

          <motion.form
            className="grid gap-6"
            onSubmit={(e) => e.preventDefault()}
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <motion.input
              variants={fadeUp}
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl border border-gold/20 focus:outline-none focus:ring-2 focus:ring-saffron bg-white"
            />
            <motion.input
              variants={fadeUp}
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl border border-gold/20 focus:outline-none focus:ring-2 focus:ring-saffron bg-white"
            />
            <motion.textarea
              variants={fadeUp}
              placeholder="Your Message"
              className="p-4 rounded-xl border border-gold/20 h-40 focus:outline-none focus:ring-2 focus:ring-saffron bg-white resize-none"
            />
            <motion.button
              variants={fadeUp}
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-linear-to-r from-saffron to-deepSaffron text-white py-4 rounded-xl font-semibold transition"
            >
              Send Message
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
