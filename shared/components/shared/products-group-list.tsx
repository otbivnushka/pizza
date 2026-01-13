'use client';

import React from 'react';
import { useIntersection } from 'react-use';
import { Title } from './title';
import { cn } from '@/shared/lib/utils';
import { ProductCard } from './product-card';
import { useCategoryStore } from '@/shared/store/categoty';
import { Product } from '@prisma/client';
import { ProductRelations } from '@/@types/prisma';

interface ProductsGroupListProps {
  title: string;
  items: ProductRelations[];
  categoryId: number;
  className?: string;
  listClassName?: string;
}

const ProductsGroupList: React.FC<ProductsGroupListProps> = ({
  title,
  items,
  listClassName,
  categoryId,
  className,
}) => {
  const setActiveCategoryId = useCategoryStore((state) => state.setActiveId);
  const intersectionRef = React.useRef<HTMLDivElement>(null);

  const intersection = useIntersection(intersectionRef, {
    threshold: 0.4,
  });

  React.useEffect(() => {
    if (intersection?.isIntersecting) {
      setActiveCategoryId(categoryId);
    }
  }, [intersection?.isIntersecting, categoryId, setActiveCategoryId]);

  return (
    <div className={cn('min-h-[50px]', className)} id={title} ref={intersectionRef}>
      <Title text={title} size="lg" className="font-extrabold mb-5" />
      <div className={cn('grid grid-cols-3 gap-[50px]', listClassName)}>
        {items.map((product, i) => (
          <ProductCard
            key={product.id * i + product.name}
            id={product.id}
            name={product.name}
            image={product.image}
            ingredients={product.ingredients}
            price={product.items.reduce((min: number, item) => Math.min(min, item.price), Infinity)}
          />
        ))}
      </div>
    </div>
  );
};

export { ProductsGroupList };
