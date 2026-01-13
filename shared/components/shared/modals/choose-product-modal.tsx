'use client';

import { Dialog, DialogContent } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import React from 'react';
import { ProductForm } from '..';
import { ProductRelations } from '@/@types/prisma';

interface ChooseProductModalProps {
  className?: string;
  product: ProductRelations;
}

const ChooseProductModal: React.FC<ChooseProductModalProps> = ({ product, className }) => {
  const router = useRouter();

  return (
    <Dialog open={Boolean(product)} onOpenChange={router.back}>
      <DialogContent
        className={cn(
          'p-0 w-[1060px] max-w-[1060px] min-h-[500px] bg-white overflow-hidden',
          className
        )}
      >
        <ProductForm product={product} onSubmit={router.back} />
      </DialogContent>
    </Dialog>
  );
};

export { ChooseProductModal };
