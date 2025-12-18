'use client';

import React, { use } from 'react';
import { cn } from '@/lib/utils';
import { useCategoryStore } from '@/store/categoty';

interface CategoriesProps {
  className?: string;
}

const cats = [
  { id: 1, name: 'Пицца' },
  { id: 2, name: 'Салаты' },
  { id: 3, name: 'Вторые' },
  { id: 4, name: 'Горячие' },
  { id: 5, name: 'Десерты' },
  { id: 6, name: 'Напитки' },
];

const Categories: React.FC<CategoriesProps> = ({ className }) => {
  const categoryActiveId = useCategoryStore((state) => state.activeId);

  return (
    <div className={cn('inline-flex gap-1 bg-gray-50 p-1 rounded-2xl', className)}>
      {cats.map(({ id, name }, index) => (
        <a
          className={cn(
            'flex items-center font-bold h-11 rounded-2xl px-5',
            id === categoryActiveId && 'bg-white shadow-md shadow-gray-200 text-primary'
          )}
          href={`/#${name}`}
          key={index}
        >
          <button>{name}</button>
        </a>
      ))}
    </div>
  );
};

export { Categories };
