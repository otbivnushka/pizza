import { cn } from '@/shared/lib/utils';
import React from 'react';
import { Title } from './title';
import { Button } from '../ui';
import Image from 'next/image';

interface ChooseProductFormProps {
  image: string;
  name: string;
  price: number;
  loading?: boolean;
  onClickAddCart: () => void;
  className?: string;
}

const ChooseProductForm: React.FC<ChooseProductFormProps> = ({
  name,
  image,
  price,
  loading,
  onClickAddCart,
  className,
}) => {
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

        <Button
          loading={loading}
          onClick={onClickAddCart}
          className="h-[55px] px-10 text-base rounded-[18px] w-full mt-14"
        >
          Добавить в корзину за {price} ₽
        </Button>
      </div>
    </div>
  );
};

export { ChooseProductForm };
