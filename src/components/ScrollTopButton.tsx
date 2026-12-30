import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-30 hidden size-11 items-center justify-center rounded-xl bg-forest-900 text-white shadow-[0_10px_24px_rgba(6,33,18,0.28)] transition-[background-color,transform] duration-150 hover:bg-forest-800 active:scale-95 md:inline-flex"
    >
      <ArrowUp className="size-5" strokeWidth={2.2} />
    </button>
  );
}
