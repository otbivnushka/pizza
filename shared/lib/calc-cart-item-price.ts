import { CartItemDTO } from '../services/dto/cart.dto';

export const calcCartItemPrice = (item: CartItemDTO): number => {
  return (
    (item.productItem.price + item.ingredients.reduce((acc, curr) => acc + curr.price, 0)) *
    item.quantity
  );
};
