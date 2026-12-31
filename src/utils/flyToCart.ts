/**
 * GPU-composited Fly-to-Cart animation using the Web Animations API.
 *
 * Clones the clicked product's image and arcs it smoothly toward whichever
 * `[data-cart-target]` button is currently visible (desktop header cart button
 * or mobile bottom navigation cart button), then invokes `onArrive` so the
 * cart icon and badge play their catch-bounce right on impact.
 */
interface FlyToCartOptions {
  imageSrc: string;
  sourceEl: HTMLElement | null;
  onArrive?: () => void;
}

function getVisibleCartTarget(): HTMLElement | null {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>('[data-cart-target]')
  );
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return el;
    }
  }
  return null;
}

export function flyProductToCart({
  imageSrc,
  sourceEl,
  onArrive,
}: FlyToCartOptions): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targetEl = getVisibleCartTarget();

  if (prefersReduced || !sourceEl || !targetEl || !('animate' in HTMLElement.prototype)) {
    onArrive?.();
    return;
  }

  const startRect = sourceEl.getBoundingClientRect();
  const endRect = targetEl.getBoundingClientRect();

  if (startRect.width === 0 || startRect.height === 0) {
    onArrive?.();
    return;
  }

  const size = Math.min(86, Math.max(58, Math.min(startRect.width, startRect.height) * 0.56));
  const startX = startRect.left + startRect.width / 2 - size / 2;
  const startY = startRect.top + startRect.height / 2 - size / 2;
  const endX = endRect.left + endRect.width / 2 - size / 2;
  const endY = endRect.top + endRect.height / 2 - size / 2;

  const dx = endX - startX;
  const dy = endY - startY;

  // Parabolic lift peaks upward so the product arcs gracefully into the cart
  const midX = dx * 0.48;
  const lift = Math.min(130, Math.max(56, Math.abs(dy) * 0.25 + 48));
  const midY = Math.min(0, dy * 0.5) - lift;
  const tilt = dx >= 0 ? 14 : -14;

  const flyer = document.createElement('div');
  flyer.setAttribute('aria-hidden', 'true');
  Object.assign(flyer.style, {
    position: 'fixed',
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '16px',
    overflow: 'hidden',
    background: '#FFFFFF',
    border: '1.5px solid rgba(13, 59, 34, 0.2)',
    boxShadow: '0 16px 32px rgba(6, 33, 18, 0.24)',
    pointerEvents: 'none',
    zIndex: '9999',
    willChange: 'transform, opacity',
    transformOrigin: 'center center',
    padding: '4px',
  });

  const img = document.createElement('img');
  img.src = imageSrc;
  img.alt = '';
  Object.assign(img.style, {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
    borderRadius: '12px',
  });
  flyer.appendChild(img);
  document.body.appendChild(flyer);

  const anim = flyer.animate(
    [
      {
        transform: 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)',
        opacity: 1,
      },
      {
        transform: `translate3d(${midX * 0.45}px, ${midY * 0.72}px, 0) scale(1.1) rotate(${-tilt * 0.35}deg)`,
        opacity: 1,
        offset: 0.28,
      },
      {
        transform: `translate3d(${midX}px, ${midY}px, 0) scale(0.82) rotate(${tilt * 0.7}deg)`,
        opacity: 0.96,
        offset: 0.56,
      },
      {
        transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.22) rotate(${tilt}deg)`,
        opacity: 0.35,
      },
    ],
    {
      duration: 680,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    }
  );

  // Trigger catch-bounce slightly before final frame so impact feels tactile
  let landed = false;
  const landTimer = window.setTimeout(() => {
    if (!landed) {
      landed = true;
      onArrive?.();
    }
  }, 600);

  anim.onfinish = () => {
    window.clearTimeout(landTimer);
    if (!landed) {
      landed = true;
      onArrive?.();
    }
    flyer.remove();
  };

  anim.oncancel = () => {
    window.clearTimeout(landTimer);
    flyer.remove();
  };
}
