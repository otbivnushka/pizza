'use client';

import { Dialog, DialogContent } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import React from 'react';
import { ChoosePizzaForm, ChooseProductForm } from '..';
import { ProductRelations } from '@/@types/prisma';

interface ChooseProductModalProps {
  className?: string;
  product: ProductRelations;
}

const ChooseProductModal: React.FC<ChooseProductModalProps> = ({ product, className }) => {
  const router = useRouter();
  const isPizzaForm = Boolean(product.items[0].pizzaType);

  return (
    <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
      <DialogContent
        className={cn(
          'p-0 w-[1060px] max-w-[1060px] min-h-[500px] bg-white overflow-hidden',
          className
        )}
      >
        {isPizzaForm ? (
          <ChoosePizzaForm
            image={product.image}
            name={product.name}
            ingredients={product.ingredients}
            items={product.items}
            onClickAdd={() => console.log(123)}
          />
        ) : (
          <ChooseProductForm
            image={product.image}
            name={product.name}
            ingredients={product.ingredients}
            items={product.items}
            onClickAdd={() => console.log(123)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export { ChooseProductModal };
