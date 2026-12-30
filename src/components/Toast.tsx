import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast-enter pointer-events-none fixed bottom-[82px] left-1/2 z-[60] flex max-w-[92vw] items-center gap-2 rounded-full bg-forest-950 px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(6,33,18,0.34)] lg:bottom-7"
    >
      {toast.tone === 'success' ? (
        <CheckCircle2 className="size-4 shrink-0 text-[#5EE08C]" />
      ) : (
        <Info className="size-4 shrink-0 text-gold-500" />
      )}
      <span className="truncate">{toast.message}</span>
    </div>
  );
}
