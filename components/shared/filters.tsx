import React from 'react';
import { Title } from './title';
import { FilterCheckbox } from './filter-checkbox';
import { Input } from '../ui';
import { RangeSlider } from './range-slider';
import { CheckboxFilterGroup } from './checkbox-filters-group';

interface FiltersProps {
  className?: string;
}

const Filters: React.FC<FiltersProps> = ({ className }) => {
  return (
    <div className={className}>
      <Title text="Фильтры" size="sm" className="mb-5 font-bold" />
      <div className="flex flex-col gap-4">
        <FilterCheckbox text="Можно собирать" value="1" />
        <FilterCheckbox text="Новинки" value="2" />
      </div>

      <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
        <p className="font-bold mb-3">Цена от и до:</p>
        <div className="flex gap-3 mb-5">
          <Input type="number" min={0} max={30000} placeholder="0" defaultValue={0} />
          <Input type="number" min={100} max={30000} placeholder="30000" />
        </div>

        <RangeSlider min={0} max={5000} step={10} value={[0, 5000]} />
      </div>

      <CheckboxFilterGroup
        title="Ингриенты"
        className="mt-5"
        limit={4}
        defaultItems={[
          { text: 'Cheese sause', value: '1' },
          { text: 'Chili sause', value: '2' },
        ]}
        items={[
          { text: 'Cheese sause', value: '1' },
          { text: 'Chili sause', value: '2' },
          { text: 'Rot sause', value: '3' },
          { text: 'Shit sause', value: '4' },
          { text: 'Piss sause', value: '5' },
          { text: 'Clean sause', value: '6' },
        ]}
      />
    </div>
  );
};

export { Filters };
