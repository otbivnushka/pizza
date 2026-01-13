import { cn } from '@/shared/lib/utils';
import React from 'react';

interface CheckoutItemDetailsProps {
  title?: React.ReactNode;
  value?: React.ReactNode;
  className?: string;
}

const CheckoutItemDetails: React.FC<CheckoutItemDetailsProps> = ({ title, value, className }) => {
  return (
    <div className={cn('flex my-4', className)}>
      <span className="flex flex-1 text-lg text-neutral-500">{title}: </span>
      <span className="font-bold text-lg">{value}</span>
    </div>
  );
};

export { CheckoutItemDetails };
