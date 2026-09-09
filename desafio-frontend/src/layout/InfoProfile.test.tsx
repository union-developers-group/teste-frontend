import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import InfoProfile from './InfoProfile';

interface Info {
  firstName: string;
  lastName: string;
  title: string;
  date: string;
  age: number;
}

const mockInfo: Info[] = [
  { firstName: 'Ana', lastName: 'Souza', title: 'Dev', date: '2024-01-01', age: 28 }  
];

describe('InfoProfile', () => {
  it('renderiza sem erros com uma lista vazia (default prop)', () => {
    const { container } = render(<InfoProfile information={[]} />);
    expect(container.querySelector('section')).toBeInTheDocument();
    expect(container.querySelector('section')?.children.length).toBe(0);
  });

  it('exibe os títulos fixos uma vez por item da lista', () => {
    render(<InfoProfile information={mockInfo} />);
    expect(screen.getAllByText('First Name')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('Last Name')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('Title')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('Date')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('Age')).toHaveLength(mockInfo.length);
  })
})    