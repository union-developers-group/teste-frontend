import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HomePage } from './HomePage';

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  );
}

describe('HomePage', () => {
  it('renders search bar', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByPlaceholderText(/search people/i)).toBeInTheDocument();
  });

  it('updates search term on input change', () => {
    renderWithProviders(<HomePage />);
    const input = screen.getByPlaceholderText(/search people/i);
    fireEvent.change(input, { target: { value: 'John' } });
    expect(input).toHaveValue('John');
  });
});
