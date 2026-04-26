'use client';
import React, { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { Categories } from './categories';
import { SortPopup } from './sort-popup';
import { Container } from './container';
import { Category } from '@prisma/client';
import { Button } from '../ui';
import { Stories } from '.';

interface TopBarProps {
  categories: Category[];
  className?: string;
}

const TopBar: React.FC<TopBarProps> = ({ categories, className }) => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <>
      <div className={cn('sticky top-0 z-10 bg-white py-5 shadow-lg shadow-black/5', className)}>
        <Container className="flex items-center justify-between">
          <Categories items={categories} />
          <div className="flex items-center gap-4">
            <SortPopup />
            <Button
              variant="secondary"
              className="bg-gray-50 px-5 h-[52px] rounded-2xl text-primary"
              onClick={() => setIsVisible(!isVisible)}
            >
              {isVisible ? 'Показать истории' : 'Скрыть истории'}
            </Button>
          </div>
        </Container>
      </div>

      <Stories className={isVisible ? 'hidden' : ''} />
    </>
  );
};

export { TopBar };
