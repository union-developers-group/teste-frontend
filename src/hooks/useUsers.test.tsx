import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUsers } from './useUsers';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );
  };
}

describe('useUsers', () => {
  it('returns initial state', () => {
    const { result } = renderHook(
      () => useUsers(1, ''),
      { wrapper: createWrapper() }
    );
    expect(result.current.users).toEqual([]);
    expect(result.current.isLoading).toBe(true);
  });
});
