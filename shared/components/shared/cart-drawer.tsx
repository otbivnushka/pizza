'use client';
import React from 'react';
import Image from 'next/image';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/components/ui/sheet';
import Link from 'next/link';
import { Button } from '../ui';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CartDrawerItem } from './cart-drawer-item';
import { getCartItemDetails } from '@/shared/lib';
import { Title } from './title';
import { useCart } from '@/shared/hooks';

const CartDrawer: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { totalAmount, items, updateItemQuantity, removeCartItem } = useCart();
  const [redirecting, setRedirecting] = React.useState(false);

  const onClickCountButton = (id: number, quantity: number, type: 'plus' | 'minus') => {
    const newQuantity = type === 'plus' ? quantity + 1 : quantity - 1;
    updateItemQuantity(id, newQuantity);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col justify-between pb-0 bg-[#F4F1EE]">
        {totalAmount > 0 && (
          <SheetHeader>
            <SheetTitle>
              В корзине <span className="font-bold">{items.length} товара</span>
            </SheetTitle>
          </SheetHeader>
        )}

        {totalAmount === 0 && (
          <div className="flex flex-col items-center justify-center w-72 h-full mx-auto">
            <Image
              src="/assets/images/empty-box.png"
              alt="empty cart"
              width={100}
              height={100}
              className="mb-4"
            />
            <Title text="В корзине нет товаров" size="md" className="mb-4" />
            <SheetClose>
              <div className="flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 h-[55px] px-10 text-base rounded-[18px] w-full">
                <ArrowLeft className="w-5 mr-2" />
                Выбрать пиццу
              </div>
            </SheetClose>
          </div>
        )}

        {totalAmount > 0 && (
          <>
            <div className="mt-5 overflow-auto scrollbar flex-1">
              {items.map((item) => (
                <CartDrawerItem
                  key={item.id}
                  id={item.id}
                  image={item.image}
                  details={
                    item.pizzaSize && item.pizzaType
                      ? getCartItemDetails(item.ingredients, item.pizzaType, item.pizzaSize)
                      : ''
                  }
                  name={item.name}
                  price={item.price}
                  quantity={item.quantity}
                  onClickCountButton={(type) => onClickCountButton(item.id, item.quantity, type)}
                  onClickRemove={() => removeCartItem(item.id)}
                  className="mb-2"
                />
              ))}
            </div>

            <SheetFooter className="bg-white p-8">
              <div className="w-full">
                <div className="flex mb-4">
                  <span className="flex flex-1 text-lg text-neutral-500">
                    Итого
                    <div className="flex-1 border-b border-dashed border-b-neutral-200 relative -top-1 mx-2" />
                  </span>

                  <span className="font-bold text-lg">{totalAmount} ₽</span>
                </div>

                <Link href="/checkout">
                  <Button
                    loading={redirecting}
                    onClick={() => setRedirecting(true)}
                    type="submit"
                    className="w-full h-12 text-base"
                  >
                    Оформить заказ
                    <ArrowRight className="w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export { CartDrawer };
