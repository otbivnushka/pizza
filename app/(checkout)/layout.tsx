import { Container, Header } from '@/shared/components/shared';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Корзина',
  description: 'Оформление заказа',
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f4f1ee]">
      <Container className="flex flex-col mb-10">
        <Header hasSearch={false} hasCart={false} className="border-gray-200" />
      </Container>
      {children}
    </main>
  );
}
