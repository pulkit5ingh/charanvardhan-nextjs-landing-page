'use client';

import Image from 'next/image';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from '@/app/lib/motion';

const testimonials = [
  {
    quote:
      'CharanVandan helped our village children receive education and moral values.',
    name: 'Ramesh Sharma',
    location: 'Vrindavan',
    avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=RameshSharma',
  },
  {
    quote: 'The food distribution during tough times was truly inspiring.',
    name: 'Sunita Devi',
    location: 'Mathura',
    avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=SunitaDevi',
  },
  {
    quote: 'Temple restoration and seva efforts are deeply meaningful.',
    name: 'Amit Patel',
    location: 'Rajkot',
    avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=AmitPatel',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className='py-24 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.10),transparent_60%),radial-gradient(ellipse_at_bottom-right,rgba(230,126,34,0.08),transparent_50%)] bg-ivory'>
      <div className='max-w-7xl mx-auto px-6'>
        <motion.div
          className='text-center mb-14'
          variants={staggerContainer(0.1)}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className='text-saffron font-semibold'>
            प्रशंसा पत्र
          </motion.p>
          <motion.h3
            variants={fadeUp}
            className='font-heading text-5xl font-bold'
          >
            Voices of Gratitude
          </motion.h3>
        </motion.div>

        <motion.div
          className='grid md:grid-cols-3 gap-8'
          variants={staggerContainer(0.15, 0.1)}
          initial='hidden'
          whileInView='show'
          viewport={viewportOnce}
        >
          {testimonials.map(({ quote, name, location, avatar }) => (
            <motion.div
              key={name}
              variants={scaleIn}
              className='p-8 rounded-3xl border border-gold/10 shadow-lg bg-white flex flex-col gap-5 hover:-translate-y-2 transition duration-300'
            >
              <div className='w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0'>
                <Quote className='w-5 h-5 text-saffron' />
              </div>
              <p className='text-muted leading-8 flex-1'>{quote}</p>
              <div className='flex items-center gap-4 pt-4 border-t border-gold/10'>
                <Image
                  src={avatar}
                  alt={name}
                  width={48}
                  height={48}
                  unoptimized
                  className='rounded-full object-cover shrink-0'
                />
                <div>
                  <h4 className='font-semibold text-dark'>{name}</h4>
                  <p className='text-muted text-sm'>{location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
