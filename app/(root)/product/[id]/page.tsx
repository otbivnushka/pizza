import {
  ChoosePizzaForm,
  ChooseProductForm,
  Container,
  GroupVariants,
  ProductForm,
  ProductImage,
  Title,
} from '@/shared/components/shared';
import { prisma } from '@/prisma/prisma-client';
import { notFound } from 'next/navigation';
import { useCartStore } from '@/shared/store/cart';
import toast from 'react-hot-toast';

export default async function ProductPage({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: Number(id) },
    include: {
      ingredients: true,
      category: { include: { products: { include: { items: true } } } },
      items: true,
    },
  });

  if (!product) {
    return notFound();
  }

  return (
    <Container className="flex flex-col my-10">
      <ProductForm product={product} />
    </Container>
  );
}
