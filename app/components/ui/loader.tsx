'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mantras = [
  { text: 'ॐ नमः शिवाय', translation: 'I bow to Shiva, the auspicious one' },
  { text: 'हर हर महादेव', translation: 'Glory to the Great God' },
  { text: 'ॐ त्र्यम्बकं यजामहे', translation: 'We worship the three-eyed Lord Shiva' },
  { text: 'शिवाय नमः', translation: 'Salutations to Shiva' },
  { text: 'ॐ शान्तिः शान्तिः शान्तिः', translation: 'Om, peace, peace, peace' },
];

export default function Loader({ onDone }: { onDone: () => void }) {
  const [mantraIndex, setMantraIndex] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setMantraIndex((i) => (i + 1) % mantras.length);
    }, 600);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      setExit(true);
      setTimeout(onDone, 700);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#1E120B',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Radial glow */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.18) 0%, transparent 65%)', pointerEvents: 'none' }} />

          {/* Rotating rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', border: '1px solid rgba(212,175,55,0.15)' }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', border: '1px solid rgba(230,126,34,0.12)' }}
          />

          {/* OM */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ fontSize: '4.5rem', color: '#D4AF37', lineHeight: 1, marginBottom: 28, textShadow: '0 0 40px rgba(212,175,55,0.6)', fontFamily: 'Noto Serif Devanagari, serif' }}
          >
            ॐ
          </motion.div>

          {/* Mantra text */}
          <div style={{ height: 90, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={mantraIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.3 }}
                style={{ textAlign: 'center' }}
              >
                <p style={{ fontFamily: 'Noto Serif Devanagari, serif', fontSize: '2rem', color: '#D4AF37', fontWeight: 600, letterSpacing: '0.02em', textShadow: '0 0 24px rgba(212,175,55,0.5)', margin: 0 }}>
                  {mantras[mantraIndex].text}
                </p>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', fontStyle: 'italic', marginTop: 8, fontFamily: 'Inter, sans-serif' }}>
                  {mantras[mantraIndex].translation}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div style={{ position: 'absolute', bottom: 48, width: 180, height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 9999, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, ease: 'linear' }}
              style={{ height: '100%', background: 'linear-gradient(to right, #E67E22, #D4AF37)', borderRadius: 9999 }}
            />
          </div>

          {/* Wordmark */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{ position: 'absolute', bottom: 20, fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.2em' }}
          >
            CharanVandan
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
