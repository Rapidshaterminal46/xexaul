// free signals: https://194-242-56-10.sslip.io/m/gh
/** Displays a server money value in PHP with tabular figures; never computes. */
import { formatMoney } from '@/lib/money';
import { cn } from '@/lib/cn';

export function Money({ amount, large = false, className }: { amount: string | number; large?: boolean; className?: string }) {
  return (
    <span className={cn('tabular', large && 'font-heading text-3xl font-bold text-brand', className)}>{formatMoney(amount)}</span>
  );
}
