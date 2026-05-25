'use client';

import Link from 'next/link';
import { useState } from 'react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Campaigns', href: '#services' },
  { label: 'Impact', href: '#impact' },
];

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className='bg-[#1F120A] text-white pt-20 pb-10'>
      <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10'>
        <div>
          <h3 className='font-heading text-4xl mb-4'>CharanVandan</h3>
          <p className='text-white/70 leading-8'>
            Serving humanity through devotion, compassion, and dharma.
          </p>
        </div>

        <div>
          <h4 className='text-xl font-semibold mb-5'>Quick Links</h4>
          <ul className='space-y-3 text-white/70'>
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className='hover:text-white transition'>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className='text-xl font-semibold mb-5'>Our Mission</h4>
          <p className='text-white/70 leading-8'>
            To serve humanity through selfless seva, spiritual wisdom, and
            compassion.
          </p>
        </div>

        <div>
          <h4 className='text-xl font-semibold mb-5'>Stay Connected</h4>
          <div className='flex'>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Enter your email'
              className='w-full px-4 py-3 rounded-l-xl bg-white/10 border border-white/10 text-white outline-none'
            />
            <button
              type='button'
              onClick={() => setEmail('')}
              className='bg-saffron px-5 rounded-r-xl hover:bg-deepSaffron transition'
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className='border-t border-white/10 mt-12 pt-6 text-center text-white/50'>
        <div className='font-heading text-5xl mb-3'>CharanVandan</div>
        <p className='text-white/70 text-lg'>
          Serving humanity through devotion, compassion, and dharma.
        </p>
        <p className='mt-2'>© 2026 CharanVandan. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
