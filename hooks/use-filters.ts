import { useRouter, useSearchParams } from 'next/navigation';
import { useSet } from 'react-use';
import { useEffect, useState } from 'react';
import { useFilterIngredients } from '@/hooks';

export interface FiltersState {
  priceFrom: number;
  priceTo: number;
  ingredients: Set<string>;
  sizes: Set<string>;
  pizzaTypes: Set<string>;
}

export const useFilters = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [prices, setPrices] = useState({
    priceFrom: Number(searchParams.get('priceFrom')) || 0,
    priceTo: Number(searchParams.get('priceTo')) || 1000,
  });

  const [sizes, sizesActions] = useSet<string>(
    new Set(searchParams.get('sizes')?.split(',') ?? [])
  );

  const [pizzaTypes, pizzaTypesActions] = useSet<string>(
    new Set(searchParams.get('pizzaTypes')?.split(',') ?? [])
  );

  const {
    ingredients,
    loading,
    selectedIds: selectedIngredients,
    toggleIngredient,
  } = useFilterIngredients(searchParams.get('ingredients')?.split(',') ?? []);

  useEffect(() => {
    const params = new URLSearchParams();

    params.set('priceFrom', String(prices.priceFrom));
    params.set('priceTo', String(prices.priceTo));

    if (sizes.size) params.set('sizes', [...sizes].join(','));
    if (pizzaTypes.size) params.set('pizzaTypes', [...pizzaTypes].join(','));
    if (selectedIngredients.size) params.set('ingredients', [...selectedIngredients].join(','));

    router.replace(`?${params.toString()}`, { scroll: false });
  }, [prices, sizes, pizzaTypes, selectedIngredients, router]);

  return {
    prices,
    setPrices,

    sizes,
    toggleSize: sizesActions.toggle,

    pizzaTypes,
    togglePizzaType: pizzaTypesActions.toggle,

    ingredients,
    ingredientsLoading: loading,
    selectedIngredients,
    toggleIngredient,
  };
};
