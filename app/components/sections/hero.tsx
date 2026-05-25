'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeUp, fadeIn, staggerContainer } from '@/app/lib/motion';

function LotusIcon() {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 21c0 0-8-5-8-11a8 8 0 0 1 8-8 8 8 0 0 1 8 8c0 6-8 11-8 11z'
        fill='#E07820'
        opacity='0.25'
      />
      <path
        d='M12 18c0 0-5-3.5-5-7.5a5 5 0 0 1 5-5 5 5 0 0 1 5 5c0 4-5 7.5-5 7.5z'
        fill='#E07820'
        opacity='0.5'
      />
      <circle cx='12' cy='10' r='2.5' fill='#E07820' />
    </svg>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <section
      id='home'
      className='relative pt-36 pb-20 min-h-[85vh] overflow-hidden bg-ivory bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.15),_transparent_40%)]'
    >
      {/* Background image */}
      <motion.div
        variants={fadeIn}
        initial='hidden'
        animate={ready ? 'show' : 'hidden'}
        transition={{ duration: 1.2 }}
        className='absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:block'
        aria-hidden='true'
      >
        <div
          className='absolute'
          style={{ left: '40%', top: '20%', width: '60%', height: '100%' }}
        >
          <Image
            src='/shiv-hero.webp'
            alt=''
            fill
            priority
            className='object-cover object-center'
            sizes='60vw'
          />
        </div>
        <div
          className='absolute inset-0'
          style={{
            background:
              'linear-gradient(to left, #FFF8E7 0%, transparent 100%)',
            left: 'auto',
            right: 0,
            width: '25%',
          }}
        />
        <div
          className='absolute inset-0'
          style={{
            height: '20%',
            background:
              'linear-gradient(to bottom, #FFF8E7 0%, transparent 100%)',
          }}
        />
        <div
          className='absolute inset-0'
          style={{
            top: 'auto',
            height: '22%',
            background: 'linear-gradient(to top, #FFF8E7 0%, transparent 100%)',
          }}
        />
      </motion.div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 py-8'>
        <motion.div
          className='max-w-2xl'
          variants={staggerContainer(0.15, 0.1)}
          initial='hidden'
          animate={ready ? 'show' : 'hidden'}
        >
          <motion.h2
            variants={fadeUp}
            className='font-heading text-5xl md:text-7xl leading-tight font-bold'
          >
            Serve with Devotion.
            <br />
            <span className='text-saffron'>Transform Lives.</span>
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className='flex items-center gap-[10px] mb-5 max-w-xl mt-6'
          >
            <div
              className='flex-1 h-px'
              style={{
                background: 'linear-gradient(to right, transparent, #D4AF37)',
              }}
            />
            <LotusIcon />
            <div
              className='flex-1 h-px'
              style={{
                background: 'linear-gradient(to left, transparent, #D4AF37)',
              }}
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className='text-muted text-lg leading-9 max-w-xl'
          >
            CharanVandan is a spiritual movement dedicated to seva, education,
            compassion, and uplifting communities with the timeless values of
            Sanatan Dharma.
          </motion.p>

          <motion.div variants={fadeUp} className='flex flex-wrap gap-4 mt-8'>
            <Link
              href='#contact'
              className='bg-gradient-to-r from-saffron to-deepSaffron text-white px-7 py-4 rounded-xl shadow-divine hover:-translate-y-1 transition'
            >
              Join Our Mission
            </Link>
            <Link
              href='#services'
              className='border border-gold text-dark px-7 py-4 rounded-xl hover:bg-white transition'
            >
              Explore Campaigns
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className='mt-[5%] max-w-[380px]'
            style={{
              background: 'rgba(255,255,255,0.6)',
              borderLeft: '3px solid #C65D00',
              padding: '16px 20px',
              backdropFilter: 'blur(4px)',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}
            >
              <span
                style={{
                  fontSize: '2rem',
                  color: '#C65D00',
                  fontFamily: 'Georgia, serif',
                  lineHeight: 1,
                  opacity: 0.7,
                }}
              >
                "
              </span>
              <div>
                <div
                  style={{
                    fontFamily: 'Noto Serif Devanagari, serif',
                    fontSize: '1.15rem',
                    color: '#C65D00',
                    fontWeight: 600,
                    margin: '4px 0',
                  }}
                >
                  लोकाः समस्ताः सुखिनो भवन्तु ।
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    color: '#6E5A45',
                    fontStyle: 'italic',
                  }}
                >
                  May all beings everywhere be happy and free.
                </div>
              </div>
              <span
                style={{
                  fontSize: '2rem',
                  color: '#C65D00',
                  fontFamily: 'Georgia, serif',
                  lineHeight: 1,
                  opacity: 0.7,
                  alignSelf: 'flex-end',
                }}
              >
                "
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
