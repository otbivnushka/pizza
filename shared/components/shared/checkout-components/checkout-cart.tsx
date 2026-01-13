import React from 'react';
import { CheckoutItem, WhiteBlock } from '..';
import { getCartItemDetails } from '@/shared/lib';
import { CartStateItem } from '@/shared/lib/get-cart-details';
import { Skeleton } from '../../ui';

interface CheckoutCartProps {
  items: CartStateItem[];
  onClickCountButton: (id: number, quantity: number, type: 'plus' | 'minus') => void;
  removeCartItem: (id: number) => void;
  loading?: boolean;
  className?: string;
}

const CheckoutCart: React.FC<CheckoutCartProps> = ({
  className,
  loading,
  items,
  removeCartItem,
  onClickCountButton,
}) => {
  return (
    <WhiteBlock title="1. Корзина" className={className}>
      <div className="flex flex-col gap-5">
        {loading && <Skeleton className="h-[60px] w-full" />}
        {items.map((item) => (
          <CheckoutItem
            key={item.id}
            id={item.id}
            details={
              item.pizzaSize && item.pizzaType
                ? getCartItemDetails(item.ingredients, item.pizzaType, item.pizzaSize)
                : ''
            }
            name={item.name}
            price={item.price}
            image={item.image}
            quantity={item.quantity}
            onClickCountButton={(type) => onClickCountButton(item.id, item.quantity, type)}
            onClickRemove={() => removeCartItem(item.id)}
          />
        ))}
      </div>
    </WhiteBlock>
  );
};

export { CheckoutCart };
