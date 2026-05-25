'use client';

import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-7 right-7 w-[46px] h-[46px] bg-saffron text-white border-none rounded-full text-[1.2rem] cursor-pointer flex items-center justify-center shadow-[0_4px_16px_rgba(224,120,32,0.4)] transition-all duration-200 z-[999] hover:bg-deepSaffron hover:scale-[1.08] ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      ↑
    </button>
  );
}
