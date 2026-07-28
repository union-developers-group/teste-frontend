import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { Layout } from './Layout';

describe('Layout', () => {
  it('renders header with logo', () => {
    render(
      <ThemeProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </ThemeProvider>
    );
    expect(screen.getByText('Find People')).toBeInTheDocument();
  });

  it('renders theme toggle button', () => {
    render(
      <ThemeProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </ThemeProvider>
    );
    expect(screen.getByLabelText('Toggle theme')).toBeInTheDocument();
  });
});
