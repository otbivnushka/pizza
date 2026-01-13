'use client';

import { ProductRelations } from '@/@types/prisma';
import { useCartStore } from '@/shared/store/cart';
import React from 'react';
import toast from 'react-hot-toast';
import { ChoosePizzaForm } from './choose-pizza-form';
import { ChooseProductForm } from './choose-product-form';

interface ProductFormProps {
  product: ProductRelations;
  onSubmit?: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSubmit }) => {
  const addCartItem = useCartStore((state) => state.addCartItem);
  const loading = useCartStore((state) => state.loading);

  const firstItem = product.items[0];
  const isPizzaForm = Boolean(firstItem.pizzaType);

  const onAddProduct = () => {
    try {
      addCartItem({
        productItemId: firstItem.id,
      });
      toast.success('Продукт добавлен в корзину');
      onSubmit?.();
    } catch (error) {
      console.error(error);
      toast.error('Произошла ошибка');
    }
  };
  const onAddPizza = (productItemId: number, ingredients: number[]) => {
    try {
      addCartItem({
        productItemId,
        ingredients,
      });
      toast.success('Пицца добавлена в корзину');
      onSubmit?.();
    } catch (error) {
      console.error(error);
      toast.error('Произошла ошибка');
    }
  };

  if (isPizzaForm) {
    return (
      <ChoosePizzaForm
        image={product.image}
        name={product.name}
        ingredients={product.ingredients}
        items={product.items}
        onClickAddCart={onAddPizza}
        loading={loading}
      />
    );
  }
  return (
    <ChooseProductForm
      image={product.image}
      name={product.name}
      price={firstItem.price}
      onClickAddCart={onAddProduct}
      loading={loading}
    />
  );
};

export { ProductForm };
