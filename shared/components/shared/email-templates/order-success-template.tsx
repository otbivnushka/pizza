import { CartItemDTO } from '@/shared/services/dto/cart.dto';
import * as React from 'react';

interface OrderSuccessTemplateProps {
  orderId: number;
  items: CartItemDTO[];
}

export function OrderSuccessTemplate({ orderId, items }: OrderSuccessTemplateProps) {
  return (
    <div>
      <h1>Спасибо за покупку</h1>

      <p>Заказ номер {orderId} оплачен</p>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.productItem.product.name} - {item.productItem.price}P x {item.quantity} ={' '}
            {item.productItem.price * item.quantity}P
          </li>
        ))}
      </ul>
    </div>
  );
}
