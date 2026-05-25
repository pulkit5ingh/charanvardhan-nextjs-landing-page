'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
  viewportOnce,
} from '@/app/lib/motion';

const pillars = [
  'Selfless Seva rooted in Dharma',
  'Compassion without boundaries',
  'Faith that moves communities',
];

export default function Impact() {
  return (
    <section id='impact' className='py-[110px] px-6 bg-ivory'>
      <motion.div
        className='max-w-7xl mx-auto overflow-hidden rounded-[42px] grid grid-cols-1 lg:grid-cols-2 max-sm:rounded-[28px]'
        style={{
          background:
            'linear-gradient(135deg, #1E120B 0%, #2F1E12 45%, #3B2417 100%)',
          boxShadow: '0 25px 80px rgba(47,30,18,0.35)',
        }}
        variants={fadeUp}
        initial='hidden'
        whileInView='show'
        viewport={viewportOnce}
      >
        {/* Image */}
        <motion.div
          variants={fadeLeft}
          className='relative min-h-[420px] max-sm:min-h-[300px] overflow-hidden'
        >
          <Image
            src='/our-impact.webp'
            alt='CharanVandan Mission'
            fill
            priority
            className='object-cover scale-[1.04]'
            sizes='(max-width: 1024px) 100vw, 50vw'
          />
          <div
            className='absolute inset-0'
            style={{
              background:
                'linear-gradient(to right, transparent 55%, rgba(30,18,11,0.65) 100%)',
            }}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          className='p-[50px] max-lg:p-[60px_40px] max-sm:p-[42px_24px] flex flex-col justify-center'
          variants={staggerContainer(0.15, 0.2)}
        >
          <motion.p
            variants={fadeUp}
            className='text-gold font-semibold tracking-[1px] mb-4 text-[0.95rem]'
          >
            प्रभाव
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className='font-heading font-bold text-white mb-5 max-lg:text-[3.2rem] max-sm:text-[2.5rem]'
            style={{ fontSize: '4.3rem', lineHeight: 1.08 }}
          >
            Our Mission, <span className='text-gold'>Our Inspiration</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className='text-white/70 text-[1.05rem] leading-[1.85] mb-8'
          >
            Every act of seva plants a seed of change. We exist to serve — not
            for recognition, but because compassion is the highest form of
            devotion.
          </motion.p>

          <motion.ul
            variants={staggerContainer(0.12)}
            className='flex flex-col gap-4'
          >
            {pillars.map((pillar) => (
              <motion.li
                key={pillar}
                variants={fadeRight}
                className='flex items-center gap-3 text-white/80 text-[0.95rem]'
              >
                <span className='w-2 h-2 rounded-full bg-gold shrink-0' />
                {pillar}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
