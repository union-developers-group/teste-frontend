import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders input with placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText(/search people/i)).toBeInTheDocument();
  });

  it('displays the current value', () => {
    render(<SearchBar value="John" onChange={() => {}} />);
    expect(screen.getByDisplayValue('John')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = jest.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Jane' } });
    expect(handleChange).toHaveBeenCalledWith('Jane');
  });

  it('has accessible label', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByLabelText('Search people')).toBeInTheDocument();
  });
});
