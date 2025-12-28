import { useEffect, useState } from 'react';
import { useSet } from 'react-use';
import { Api } from '@/shared/services/api-client';

export type IngredientItem = {
  value: string;
  text: string;
};

export const useFilterIngredients = (initialIds: string[] = []) => {
  const [ingredients, setIngredients] = useState<IngredientItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedIds, { toggle }] = useSet<string>(new Set(initialIds));

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        const data = await Api.ingredients.getAll();
        setIngredients(
          data.map((item) => ({
            value: String(item.id),
            text: item.name,
          }))
        );
      } finally {
        setLoading(false);
      }
    };

    fetchIngredients();
  }, []);

  return {
    ingredients,
    loading,
    selectedIds,
    toggleIngredient: toggle,
  };
};
