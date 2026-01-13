import Link from 'next/link';
import React from 'react';
import { Title } from './title';
import { Plus } from 'lucide-react';
import { Ingredient } from '@prisma/client';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  ingredients: Ingredient[];
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  ingredients,
  className,
}) => {
  return (
    <div className={className}>
      <Link href={`/product/${id}`}>
        <div className="flex justify-center p-6 bg-secondary rounded-lg h-[260px]">
          <img className="w-[215px] h-[215px]" src={image} alt={name} />
        </div>

        <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />

        <p className="text-sm text-gray-400">{ingredients.map((i) => i.name).join(', ')}</p>

        <div className="flex justify-between items-center mt-4">
          <Title text={'от: ' + String(price) + ' ₽'} size="sm" className="font-bold" />
          <span className="text-[15px] flex items-center justify-between text-primary gap-1">
            <Plus size={20} className="mr-1" />
            Добавить
          </span>
        </div>
      </Link>
    </div>
  );
};

export { ProductCard };
