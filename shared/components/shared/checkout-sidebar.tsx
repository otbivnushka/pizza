import { cn } from '@/shared/lib/utils';
import React from 'react';
import { WhiteBlock } from './white-block';
import { CheckoutItemDetails } from './checkout-item-details';
import { ArrowRight, Package, Percent, Truck } from 'lucide-react';
import { Button, Skeleton } from '../ui';

const VAT = 15;
const DELIVERY_PRICE = 100;

interface CheckoutSidebarProps {
  submitting?: boolean;
  totalAmount: number;
  loading?: boolean;
  className?: string;
}

const CheckoutSidebar: React.FC<CheckoutSidebarProps> = ({
  submitting,
  totalAmount,
  className,
  loading,
}) => {
  const vatPrice = (totalAmount * VAT) / 100;
  const totalPrice = totalAmount + DELIVERY_PRICE + vatPrice;

  return (
    <div className={cn(className, 'w-[450px]')}>
      <WhiteBlock className="p-6 sticky top-4">
        <div className="flex flex-col gap-1">
          <span className="text-xl">Итого:</span>
          {loading ? (
            <Skeleton className="h-9 w-32" />
          ) : (
            <span className="text-3xl font-extrabold">{totalPrice} P</span>
          )}
        </div>

        <CheckoutItemDetails
          title={
            <div className="flex items-center">
              <Package className="mr-4" size={18} />
              <p>Стоимость корзины</p>{' '}
            </div>
          }
          value={loading ? <Skeleton className="h-7 w-16" /> : `${totalAmount} P`}
        />
        <CheckoutItemDetails
          title={
            <div className="flex items-center">
              <Percent className="mr-4" size={18} />
              <p>Налоги</p>
            </div>
          }
          value={loading ? <Skeleton className="h-7 w-16" /> : `${vatPrice} P`}
        />
        <CheckoutItemDetails
          title={
            <div className="flex items-center">
              <Truck className="mr-4" size={18} />
              <p>Доставка</p>
            </div>
          }
          value={loading ? <Skeleton className="h-7 w-16" /> : `${DELIVERY_PRICE} P`}
        />

        <Button
          loading={submitting}
          type="submit"
          className="w-full h-14 rounded-2xl mt-6 text-base font-bold"
        >
          Перейти к оплате
          <ArrowRight className="w-5 ml-2" />
        </Button>
      </WhiteBlock>
    </div>
  );
};

export { CheckoutSidebar };
