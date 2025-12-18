import { Container, Title, TopBar, Filters, ProductsGroupList } from '@/components/shared';

export default function Home() {
  return (
    <>
      <Container className="mt-10">
        <Title text="Все пиццы" size="lg" className="font-extrabold" />
      </Container>
      <TopBar />

      <Container className="mt-10 pb-14">
        <div className="flex gap-[60px]">
          <div className="w-[250px]">
            <Filters />
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-16">
              <ProductsGroupList
                title={'Пицца'}
                items={[
                  {
                    id: 1,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 2,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 3,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 4,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 5,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 6,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 7,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 8,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 9,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 10,
                    name: 'Пицца 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTmdDgwZMXkXzHiU_mN0ayDSWMnNlJQj994A&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                ]}
                categoryId={1}
              />

              <ProductsGroupList
                title={'Салаты'}
                items={[
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                  {
                    id: 1,
                    name: 'Завтрак 1',
                    imageUrl:
                      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7r78iiS80HBa485KhpbN5rRFX6o006zc48w&s',
                    items: [{ price: 1000 }, { price: 2000 }, { price: 3000 }],
                    price: 1000,
                  },
                ]}
                categoryId={2}
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
