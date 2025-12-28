import { Ingredient, ProductItem } from '@prisma/client';
import { calcTotalPizzaPrice } from '.';
import { mapPizzaType } from '../constants/pizza';

export const getPizzaDetails = (
  size: number,
  type: number,
  items: ProductItem[],
  ingredients: Ingredient[],
  selectedIngredients: Set<number>
) => {
  const totalPrice = calcTotalPizzaPrice(size, type, items, ingredients, selectedIngredients);
  const textDetails = `${size} см, ${mapPizzaType[type]} тесто`;
  return { textDetails, totalPrice };
};
