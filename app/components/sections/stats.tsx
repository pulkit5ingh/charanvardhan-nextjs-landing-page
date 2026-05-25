'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '@/app/lib/motion';

const stats = [
  { end: 10000, suffix: 'K+', divisor: 1000, label: 'Meals Served' },
  { end: 2000,  suffix: 'K+', divisor: 1000, label: 'Families Helped' },
  { end: 500,   suffix: '+',  divisor: 1,    label: 'Volunteers' },
  { end: 50,    suffix: '+',  divisor: 1,    label: 'Campaigns Done' },
];

function CountUp({ end, suffix, divisor, duration = 2000 }: { end: number; suffix: string; divisor: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  const display = divisor > 1 ? (count / divisor).toFixed(count >= end ? 0 : 1) : count;

  return (
    <div ref={ref} className="text-5xl font-bold text-saffron tabular-nums">
      {display}{suffix}
    </div>
  );
}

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
          {stats.map(({ end, suffix, divisor, label }) => (
            <motion.div
              key={label}
              variants={scaleIn}
              className="text-center p-8 bg-ivory rounded-3xl shadow-lg border border-gold/10 hover:-translate-y-2 transition duration-300"
            >
              <CountUp end={end} suffix={suffix} divisor={divisor} />
              <p className="mt-3 text-muted">{label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
