'use client';

import Image from 'next/image';
import { Flame, BookOpen, HandHeart, Sprout, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, fadeLeft, scaleIn, staggerContainer, viewportOnce } from '@/app/lib/motion';

const features = [
  { icon: Flame, title: 'Spiritual Service', desc: 'Devotion-driven dharmic seva.' },
  { icon: BookOpen, title: 'Sacred Traditions', desc: 'Preserving timeless values.' },
  { icon: HandHeart, title: 'Community Welfare', desc: 'Care for those in need.' },
  { icon: Sprout, title: 'Holistic Impact', desc: 'Social & spiritual growth.' },
];

export default function About() {
  return (
    <section id="about" className="py-[110px] px-6 bg-ivory">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[70px] items-center">

        {/* Image */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[40px] shadow-[0_25px_80px_rgba(212,175,55,0.18)] bg-white">
            <Image
              src="/about-us.jpg"
              alt="CharanVandan Mission"
              width={720}
              height={720}
              className="w-full h-[520px] object-cover scale-[1.02] block max-lg:h-[400px] max-sm:h-[300px]"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(47,30,18,0.45), transparent 50%)' }} />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={viewportOnce}
              className="absolute left-7 bottom-7 max-sm:left-4 max-sm:bottom-4 flex items-center gap-4 bg-white/90 backdrop-blur-[14px] px-[22px] py-[18px] rounded-[20px] shadow-[0_14px_30px_rgba(0,0,0,0.08)] max-sm:px-4 max-sm:py-[14px]"
            >
              <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-saffron fill-saffron/30" />
              </div>
              <div>
                <strong className="text-base text-dark block">5+ Years</strong>
                <p className="text-sm text-muted mt-1">of Spiritual Service</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="max-w-[650px]"
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-saffron font-semibold tracking-[1px] mb-[14px]">
            परिचय
          </motion.p>

          <motion.h2 variants={fadeUp} className="font-heading text-[4.3rem] leading-[1.08] font-bold text-dark mb-[26px] max-lg:text-[3.2rem] max-sm:text-[2.4rem]">
            Serving Humanity Through{' '}
            <span className="text-deepSaffron">Faith, Compassion & Seva</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="text-[1.08rem] leading-[1.95] text-muted mb-8">
            Rooted in Sanatan Dharma, CharanVandan uplifts communities through
            selfless seva, sacred wisdom, and compassionate action.
          </motion.p>

          <motion.div
            variants={staggerContainer(0.1, 0)}
            className="grid grid-cols-2 gap-5 max-sm:grid-cols-1"
          >
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={scaleIn}
                className="flex gap-4 items-start bg-white p-[22px] rounded-3xl border border-gold/15 shadow-[0_10px_30px_rgba(212,175,55,0.08)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_18px_40px_rgba(212,175,55,0.16)]"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-saffron" />
                </div>
                <div>
                  <h4 className="text-[1.05rem] font-bold text-dark mb-2">{title}</h4>
                  <p className="text-[0.92rem] leading-[1.7] text-muted">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
