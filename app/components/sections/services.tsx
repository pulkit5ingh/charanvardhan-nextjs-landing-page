'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/app/lib/motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const campaigns = [
  {
    title: 'Anna Daan',
    image: '/services/AnnaDaan-compressed.jpg',
    desc: 'Providing nutritious food to the needy and hungry.',
  },
  {
    title: 'Gurukul Education',
    image: '/services/GurukulEducation-compressed.jpg',
    desc: 'Empowering children with knowledge and values.',
  },
  {
    title: 'Gau Seva',
    image: '/services/GauSeva-compressed.jpg',
    desc: 'Caring for cows and preserving sacred traditions.',
  },
  {
    title: 'Temple Restoration',
    image: '/services/TempleRestoration-compressed.jpg',
    desc: 'Reviving ancient temples and spiritual places.',
  },
  {
    title: 'Disaster Relief',
    image: '/services/DisasterRelief-compressed.jpg',
    desc: 'Helping communities recover in difficult times.',
  },
  {
    title: 'Women Empowerment',
    image: '/services/WomenEmpowerment-compressed.jpg',
    desc: 'Supporting women towards growth and independence.',
  },
];

export default function Services() {
  return (
    <section id='services' className='py-24 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-6'>
        <motion.div
          className='text-center mb-14'
          variants={staggerContainer(0.1)}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className='text-saffron font-semibold'>
            सेवा अभियान
          </motion.p>
          <motion.h3
            variants={fadeUp}
            className='font-heading text-5xl font-bold'
          >
            Our Sacred Campaigns
          </motion.h3>
          <motion.p variants={fadeUp} className='text-muted mt-3 text-lg'>
            Every act of seva creates a ripple of divine change.
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
        >
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            className='pb-12!'
          >
            {campaigns.map(({ title, image, desc }) => (
              <SwiperSlide key={title}>
                <div className='rounded-3xl overflow-hidden bg-ivory shadow-lg border border-gold/15 hover:-translate-y-2 transition duration-500 h-full'>
                  <div className='relative w-full h-48'>
                    <Image
                      src={image}
                      alt={title}
                      fill
                      priority={title === 'Anna Daan'}
                      className='object-cover'
                      sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                    />
                  </div>
                  <div className='p-5 text-center'>
                    <h4 className='text-xl font-semibold'>{title}</h4>
                    <p className='text-muted text-sm mt-2 leading-6'>{desc}</p>
                    <Link
                      href='#contact'
                      className='text-saffron font-semibold mt-4 inline-block'
                    >
                      Know More →
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
