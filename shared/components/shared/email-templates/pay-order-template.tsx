import * as React from 'react';

interface PayOrderTemplateProps {
  orderId: number;
  totalAmount: number;
  paymentUrl: string;
}

export function PayOrderTemplate({ orderId, totalAmount, paymentUrl }: PayOrderTemplateProps) {
  return (
    <div>
      <h1>Заказ №{orderId}</h1>

      <p>
        Оплатите заказ на сумму {totalAmount} P. <a href={paymentUrl}>Ссылка для оплаты</a>
      </p>
    </div>
  );
}
