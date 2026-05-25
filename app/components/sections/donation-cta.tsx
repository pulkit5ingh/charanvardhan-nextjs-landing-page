'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
  viewportOnce,
} from '@/app/lib/motion';

export default function DonationCta() {
  return (
    <section className='py-[110px] px-6 bg-ivory max-sm:py-[70px] max-sm:px-4'>
      <motion.div
        className='max-w-7xl mx-auto px-20 py-20 rounded-[42px] overflow-hidden relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[60px] items-center max-lg:px-9 max-lg:py-[60px] max-lg:gap-10 max-sm:px-6 max-sm:py-[42px] max-sm:rounded-[28px]'
        style={{
          background:
            'linear-gradient(135deg, #E67E22 0%, #C65D00 48%, #D4AF37 100%)',
          boxShadow: '0 25px 80px rgba(198,93,0,0.28)',
        }}
        variants={fadeUp}
        initial='hidden'
        whileInView='show'
        viewport={viewportOnce}
      >
        <div
          className='absolute inset-0 pointer-events-none'
          style={{
            background:
              'radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 35%), radial-gradient(circle at bottom left, rgba(255,255,255,0.08), transparent 45%)',
          }}
        />

        {/* Content */}
        <motion.div
          className='relative z-10'
          variants={staggerContainer(0.12, 0.15)}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
        >
          <motion.p
            variants={fadeUp}
            className='text-[0.95rem] font-semibold tracking-[1px] mb-[14px]'
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            दान अभियान
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className='font-heading font-bold text-white mb-5 max-lg:text-[3.2rem] max-sm:text-[2.4rem]'
            style={{ fontSize: '4.4rem', lineHeight: 1.05 }}
          >
            Become a Part of This{' '}
            <span style={{ color: '#FFF8E7' }}>Divine Mission</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className='text-[1.08rem] leading-[1.95] max-w-[620px]'
            style={{ color: 'rgba(255,255,255,0.92)' }}
          >
            Your support helps us serve meals, educate children, restore
            temples, protect sacred traditions, and uplift communities through
            compassionate seva.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className='flex gap-[18px] mt-[38px] flex-wrap'
          >
            <Link
              href='#contact'
              className='px-[30px] py-4 rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1 bg-white text-deepSaffron'
              style={{ boxShadow: '0 14px 30px rgba(255,255,255,0.18)' }}
            >
              Donate Now
            </Link>
            <Link
              href='#services'
              className='px-[30px] py-4 rounded-2xl font-semibold transition-all duration-300 text-white border hover:bg-white/10'
              style={{
                borderColor: 'rgba(255,255,255,0.28)',
                backdropFilter: 'blur(10px)',
              }}
            >
              Explore Campaigns
            </Link>
          </motion.div>
        </motion.div>

        {/* Diya */}
        <motion.div
          className='flex items-center justify-center'
          variants={fadeRight}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Image
            src='/diya.webp'
            alt='Lit diya — CharanVandan seva'
            width={512}
            height={512}
            className='w-full max-w-[380px] max-sm:max-w-[260px] h-auto object-contain'
            style={{ mixBlendMode: 'screen' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
