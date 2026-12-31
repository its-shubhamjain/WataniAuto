import { useQuery, useQueryClient } from '@tanstack/react-query';

import { catalogueRepository, type CarModel } from './catalogue-repository';

// The catalogue changes rarely, so it is fetched at most once every ten minutes.
const staleTime = 10 * 60 * 1000;
const modelsKey = ['models'];

export const useBrands = () => useQuery({ queryKey: ['brands'], queryFn: catalogueRepository.getBrands, staleTime });

export const useModels = () => useQuery({ queryKey: modelsKey, queryFn: catalogueRepository.getModels, staleTime });

export function useModel(id: string) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ['model', id],
    queryFn: () => catalogueRepository.getModel(id),
    staleTime,
    // Opening a car from the list shows at once, because the list already holds all of its data.
    initialData: () => queryClient.getQueryData<CarModel[]>(modelsKey)?.find((model) => model.id === id),
  });
}
