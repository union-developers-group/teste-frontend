import { useQuery } from '@tanstack/react-query';
import { fetchUsers, fetchUserById } from '../api/userApi';
import type { User } from '../types/user';
import { useMemo } from 'react';

const ITEMS_PER_PAGE = 10;

export function useUsers(page: number, searchTerm: string) {
  const query = useQuery({
    queryKey: ['users'],
    queryFn: () => fetchUsers(page),
    staleTime: 5 * 60 * 1000,
  });

  const filteredUsers = useMemo(() => {
    if (!query.data) return [];
    const term = searchTerm.toLowerCase().trim();

    return query.data.results.filter((user: User) => {
      if (!term) return true;
      const firstName = user.name.first.toLowerCase();
      const lastName = user.name.last.toLowerCase();
      const age = user.dob.age.toString();

      return (
        firstName.includes(term) ||
        lastName.includes(term) ||
        age === term
      );
    });
  }, [query.data, searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const pageStart = (page - 1) * ITEMS_PER_PAGE;
  const pageEnd = pageStart + ITEMS_PER_PAGE;
  const paginatedUsers = filteredUsers.slice(pageStart, pageEnd);

  return {
    users: paginatedUsers,
    totalPages,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}

export function useUserById(userId: string) {
  return useQuery({
    queryKey: ['users', userId],
    queryFn: () => fetchUserById(userId),
    staleTime: 5 * 60 * 1000,
  });
}
