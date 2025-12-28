import { cn } from '@/shared/lib/utils';
import { Ingredient, ProductItem } from '@prisma/client';
import React from 'react';
import { ProductImage } from './product-image';
import { Title } from './title';
import { Button } from '../ui';
import Image from 'next/image';

interface ChooseProductFormProps {
  image: string;
  name: string;
  onClickAdd: (itemId: number, ingredients: number[]) => void;
  className?: string;
}

const ChooseProductForm: React.FC<ChooseProductFormProps> = ({
  name,
  image,
  onClickAdd,
  className,
}) => {
  const textDetails = '30 см, трад тесто 30';
  const totalPrice = 345;
  return (
    <div className={cn('flex flex-1', className)}>
      <div className="flex items-center justify-center flex-1 relative w-full">
        <Image
          src={image}
          alt=""
          width={350}
          height={350}
          className="relative left-2 top-2 transition-all z-10 duration-300"
        />
      </div>
      <div className="w-[490px] bg-[#f7f6f5] p-7">
        <Title text={name} size="md" />
        <p className="text-gray-400">{textDetails}</p>

        <Button className="h-[55px] px-10 text-base rounded-[18px] w-full mt-14">
          Добавить в корзину за {totalPrice} ₽
        </Button>
      </div>
    </div>
  );
};

export { ChooseProductForm };
