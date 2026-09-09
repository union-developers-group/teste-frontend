import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Pagination from './Pagination';

describe('Pagination', () => {
  const setup = (props: Partial<React.ComponentProps<typeof Pagination>> = {}) => {
    const onPageChange = jest.fn();
    const defaultProps = {
      currentPage: 1,
      totalPages: 5,
      onPageChange,
    };
    render(<Pagination {...defaultProps} {...props} />);
    return { onPageChange };
  };

  it('renderiza um botão para cada página', () => {
    setup({ totalPages: 5 });
    [1, 2, 3, 4, 5].forEach((page) => {
      expect(screen.getByRole('button', { name: String(page) })).toBeInTheDocument();
    });
  });

  it('desabilita o botão anterior na primeira página', () => {
    setup({ currentPage: 1, totalPages: 5 });
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toBeDisabled(); 
  });

  it('não chama onPageChange ao clicar em anterior na primeira página', () => {
    const { onPageChange } = setup({ currentPage: 1, totalPages: 5 });
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]);
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('não chama onPageChange ao clicar em próximo na última página', () => {
    const { onPageChange } = setup({ currentPage: 5, totalPages: 5 });
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[buttons.length - 1]);
    expect(onPageChange).not.toHaveBeenCalled();
  });
});    