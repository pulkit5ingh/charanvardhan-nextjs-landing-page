'use client';

import { motion } from 'framer-motion';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '@/app/lib/motion';

const stats = [
  { value: '10K+', label: 'Meals Served' },
  { value: '2K+', label: 'Families Helped' },
  { value: '500+', label: 'Volunteers' },
  { value: '50+', label: 'Campaigns Done' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          className="text-center mb-16"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-saffron font-semibold">By The Numbers</motion.p>
          <motion.h3 variants={fadeUp} className="font-heading text-5xl font-bold">Transforming Lives</motion.h3>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-4 gap-8"
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {stats.map(({ value, label }) => (
            <motion.div
              key={label}
              variants={scaleIn}
              className="text-center p-8 bg-ivory rounded-3xl shadow-lg border border-gold/10 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl font-bold text-saffron">{value}</div>
              <p className="mt-3 text-muted">{label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
