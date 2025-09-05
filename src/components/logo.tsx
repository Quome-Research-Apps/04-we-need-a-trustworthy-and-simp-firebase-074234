import { Pill } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Pill className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
        Pill Partner
      </h1>
    </div>
  );
}
