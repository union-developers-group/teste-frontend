import { render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import Search from './Search';

describe('Search', () => {
  it('renderiza o input corretamente', () => {
    render(<Search value="" onChange={jest.fn()} />);
    expect(screen.getByPlaceholderText('Search people...')).toBeInTheDocument();
  });

  it('exibe o value recebido via props', () => {
    render(<Search value="Ana" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText('Search people...') as HTMLInputElement;
    expect(input.value).toBe('Ana');
  });

  it('renderiza corretamente com value vazio', () => {
    render(<Search value="" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText('Search people...') as HTMLInputElement;
    expect(input.value).toBe('');
  });
})    