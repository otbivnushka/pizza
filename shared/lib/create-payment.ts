import { PaymentData } from '@/@types/yookassa';
import axios from 'axios';

interface CreatePaymentProps {
  amount: number;
  description: string;
  orderId: number;
}

export async function createPayment(details: CreatePaymentProps) {
  const { data } = await axios.post<PaymentData>(
    'https://api.yookassa.ru/v3/payments',
    {
      amount: {
        value: details.amount,
        currency: 'RUB',
      },
      capture: true,
      description: details.description,
      metadata: {
        order_id: details.orderId,
      },
      confirmation: {
        type: 'redirect',
        return_url: 'http://localhost:3000/?paid',
      },
    },
    {
      auth: {
        password: process.env.YOOKASSA_API_KEY as string,
        username: '1253986',
      },
      headers: {
        'Idempotence-Key': Math.random().toString(36).substring(7),
      },
    }
  );

  return data;
}
