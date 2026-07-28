import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProfilePage } from './ProfilePage';

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      {ui}
    </QueryClientProvider>
  );
}

describe('ProfilePage', () => {
  it('shows loading state initially', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/user/123']}>
        <Routes>
          <Route path="/user/:id" element={<ProfilePage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('Loading profile...')).toBeInTheDocument();
  });
});
