'use client';

import React from 'react';
import { Title } from './title';
import { Input } from '../ui';
import { RangeSlider } from './range-slider';
import { CheckboxFilterGroup } from './checkbox-filters-group';
import { useFilters } from '@/shared/hooks';

interface FiltersProps {
  className?: string;
}

export const Filters: React.FC<FiltersProps> = ({ className }) => {
  const {
    prices,
    setPrices,

    sizes,
    toggleSize,

    pizzaTypes,
    togglePizzaType,

    ingredients,
    ingredientsLoading,
    selectedIngredients,
    toggleIngredient,
  } = useFilters();

  return (
    <div className={className}>
      <Title text="Фильтры" size="sm" className="mb-5 font-bold" />

      <CheckboxFilterGroup
        title="Тип теста"
        name="pizza-type"
        items={[
          { value: '1', text: 'Тонкое' },
          { value: '2', text: 'Традиционное' },
        ]}
        onClickCheckbox={togglePizzaType}
        defaultValue={[...pizzaTypes]}
      />

      <CheckboxFilterGroup
        title="Размер пиццы"
        name="pizza-size"
        items={[
          { value: '20', text: '20 см' },
          { value: '30', text: '30 см' },
          { value: '40', text: '40 см' },
        ]}
        onClickCheckbox={toggleSize}
        defaultValue={[...sizes]}
      />

      <div className="mt-5 border-y py-6">
        <p className="font-bold mb-3">Цена:</p>

        <div className="flex gap-3 mb-5">
          <Input
            type="number"
            value={prices.priceFrom}
            onChange={(e) => setPrices((p) => ({ ...p, priceFrom: Number(e.target.value) }))}
          />
          <Input
            type="number"
            value={prices.priceTo}
            onChange={(e) => setPrices((p) => ({ ...p, priceTo: Number(e.target.value) }))}
          />
        </div>

        <RangeSlider
          min={0}
          max={1000}
          step={10}
          value={[prices.priceFrom, prices.priceTo]}
          onValueChange={([from, to]) => setPrices({ priceFrom: from, priceTo: to })}
        />
      </div>

      <CheckboxFilterGroup
        title="Ингредиенты"
        name="ingredients"
        items={ingredients}
        loading={ingredientsLoading}
        onClickCheckbox={toggleIngredient}
        defaultValue={[...selectedIngredients]}
      />
    </div>
  );
};
