'use server';

import { prisma } from '@/prisma/prisma-client';
import { CheckoutFormValues } from '@/shared/components/shared/checkout-components/checkout-form-schema';
import { OrderStatus } from '@prisma/client';

export async function createOrder(data: CheckoutFormValues) {
  console.log(data);
  const token = '111111';

  await prisma.order.create({
    data: {
      token,
      totalAmount: 100,
      status: OrderStatus.PENDING,
      items: [],
      fullName: data.firstName + ' ' + data.lastName,
      email: data.email,
      phone: data.phone,
      address: data.address,
      comment: data.comment,
    },
  });
}
