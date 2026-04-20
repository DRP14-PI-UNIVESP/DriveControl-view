import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { instructorQueryKeys } from '@/resources/services/instructor';
import type { IInstructorSearchPageProps } from './instructor-search.model';

export function useInstructorSearchViewModel({ instructorService }: IInstructorSearchPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const { data: instructors = [], isPending } = useQuery({
    queryKey: instructorQueryKeys.list({ search, category: categoryFilter ?? undefined }),
    queryFn: () => instructorService.list({ search, category: categoryFilter ?? undefined }),
  });

  return {
    instructors,
    isPending,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
  };
}
