import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL, trackInitiateCheckout } from '../config/course';

type CheckoutVariant = 'gold' | 'navy' | 'header';

interface CheckoutLinkProps {
  children: ReactNode;
  sourceLocation: string;
  variant?: CheckoutVariant;
  showArrow?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<CheckoutVariant, string> = {
  gold: 'bg-amber-500 text-navy-950 hover:bg-amber-400 min-h-[54px] px-7 py-3.5 text-sm sm:text-[15px] font-bold rounded-md',
  navy: 'bg-navy-950 text-white hover:bg-navy-800 min-h-[54px] px-7 py-3.5 text-sm sm:text-[15px] font-bold rounded-md',
  header:
    'border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-navy-950 min-h-[40px] px-4 py-2 text-xs sm:text-[13px] font-bold rounded-md',
};

export function CheckoutLink({
  children,
  sourceLocation,
  variant = 'gold',
  showArrow = true,
  className = '',
}: CheckoutLinkProps) {
  const handleClick = () => {
    trackInitiateCheckout(sourceLocation);
  };

  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      data-checkout-link="true"
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 tracking-tight transition-all duration-150 ease-out active:translate-y-0 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-500 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
