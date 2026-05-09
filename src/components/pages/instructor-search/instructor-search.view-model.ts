import { useState } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { instructorQueryKeys } from '@/resources/services/instructor';
import type { IInstructorSearchPageProps } from './instructor-search.model';

export function useInstructorSearchViewModel({ instructorService }: IInstructorSearchPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState('');
  const [radiusKmFilter, setRadiusKmFilter] = useState<string>('5');
  const [appliedFilters, setAppliedFilters] = useState<{
    search: string;
    category?: string;
    region?: string;
    radiusKm?: number;
  }>({
    search: '',
  });

  const { data: instructors = [], isPending, error } = useQuery({
    queryKey: instructorQueryKeys.list({
      search: appliedFilters.search,
      category: appliedFilters.category,
      region: appliedFilters.region,
      radiusKm: appliedFilters.radiusKm,
    }),
    queryFn: () => instructorService.list({
      search: appliedFilters.search,
      category: appliedFilters.category,
      region: appliedFilters.region,
      radiusKm: appliedFilters.radiusKm,
    }),
  });

  const applyFilters = () => {
    const normalizedRegion = regionFilter.trim();
    const normalizedRadiusKm = Number(radiusKmFilter);

    setAppliedFilters({
      search: search.trim(),
      category: categoryFilter ?? undefined,
      region: normalizedRegion || undefined,
      radiusKm: normalizedRegion ? normalizedRadiusKm : undefined,
    });
  };

  const getErrorMessage = () => {
    if (!error) return null;
    if (!axios.isAxiosError(error)) return 'Não foi possível buscar instrutores agora.';

    const status = error.response?.status;
    const responseMessage = typeof error.response?.data === 'object' && error.response?.data !== null
      ? String((error.response?.data as { message?: string }).message ?? '')
      : '';

    if (status === 400 && /region not found/i.test(responseMessage)) {
      return 'Localidade não encontrada. Tente informar um CEP válido ou endereço mais completo.';
    }

    if (status === 500 && appliedFilters.region) {
      return 'Busca por localidade indisponível no momento. Tente novamente mais tarde.';
    }

    return responseMessage || 'Não foi possível buscar instrutores agora.';
  };

  return {
    instructors,
    isPending,
    errorMessage: getErrorMessage(),
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    regionFilter,
    setRegionFilter,
    radiusKmFilter,
    setRadiusKmFilter,
    applyFilters,
  };
}
