'use client';

import { cn } from '@/shared/lib/utils';
import { Ingredient, ProductItem } from '@prisma/client';
import React from 'react';
import { ProductImage } from './product-image';
import { Title } from './title';
import { Button } from '../ui';
import { GroupVariants, IngredientItem } from '.';
import { PizzaSize, PizzaType, pizzaTypes } from '@/shared/constants/pizza';
import { usePizzaOpitions } from '@/shared/hooks';
import { getPizzaDetails } from '@/shared/lib';

interface ChoosePizzaFormProps {
  image: string;
  name: string;
  ingredients: Ingredient[];
  items: ProductItem[];
  loading?: boolean;
  onClickAddCart: (productItemId: number, ingredients: number[]) => void;
  className?: string;
}

const ChoosePizzaForm: React.FC<ChoosePizzaFormProps> = ({
  name,
  image,
  ingredients,
  items,
  loading,
  onClickAddCart,
  className,
}) => {
  const {
    size,
    type,
    selectedIngredients,
    availableSizes: availablePizzasSizes,
    currentItemId,
    setSize,
    setType,
    addIngredient,
  } = usePizzaOpitions(items);
  const { textDetails, totalPrice } = getPizzaDetails(
    size,
    type,
    items,
    ingredients,
    selectedIngredients
  );

  const handleOnClickAddCart = () => {
    onClickAddCart(currentItemId!, Array.from(selectedIngredients));
  };

  return (
    <div className={cn('flex flex-1', className)}>
      <ProductImage image={image} size={size} className="w-[300px]" />

      <div className="w-[490px] bg-[#f7f6f5] p-7">
        <Title text={name} size="md" />
        <p className="text-gray-400">{textDetails}</p>
        <div className="flex flex-col gap-4 mt-6">
          <GroupVariants
            items={availablePizzasSizes}
            selectedValue={String(size)}
            onClick={(value) => setSize(Number(value) as PizzaSize)}
          />
          <GroupVariants
            items={pizzaTypes}
            selectedValue={String(type)}
            onClick={(value) => setType(Number(value) as PizzaType)}
          />
        </div>
        <div className="bg-gray-50 p-5 rounded-md h-[420px] overflow-auto scrollbar">
          <div className="grid grid-cols-3 gap-6">
            {ingredients.map((item) => (
              <IngredientItem
                key={item.id}
                name={item.name}
                image={item.image}
                price={item.price}
                active={selectedIngredients.has(item.id)}
                onClick={() => addIngredient(item.id)}
              />
            ))}
          </div>
        </div>

        <Button
          loading={loading}
          onClick={handleOnClickAddCart}
          className="h-[55px] px-10 text-base rounded-[18px] w-full mt-14"
        >
          Добавить в корзину за {totalPrice} P
        </Button>
      </div>
    </div>
  );
};

export { ChoosePizzaForm };
