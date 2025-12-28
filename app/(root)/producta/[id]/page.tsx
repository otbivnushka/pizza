import { Container, GroupVariants, ProductImage, Title } from '@/shared/components/shared';
import { prisma } from '@/prisma/prisma-client';
import { notFound } from 'next/navigation';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id: Number(id) } });

  if (!product) {
    return notFound();
  }

  return (
    <Container className="flex flex-col my-10">
      <div className="flex flex-1">
        <ProductImage image={product.image} size={20} />

        <div className="w-[490px] bg-[#FCFCFC] p-7">
          <Title text={product.name} size="md" className="font-extrabold mb-1" />

          <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

          <GroupVariants
            selectedValue="2"
            items={[
              { name: 'Маленькая', value: '1' },
              { name: 'Большая', value: '2' },
              { name: 'Средняя', value: '3' },
            ]}
          />
        </div>
      </div>
    </Container>
  );
}
