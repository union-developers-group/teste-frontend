import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LocationInfoProfile from './LocationInfoProfile';

interface LocationInfo{
   city: string;
   state: string;
   country: string;
}
const mockInfo: LocationInfo[] = [
  { city: 'Akron', state: 'Maryland', country: 'United States'}  
];

describe('InfoProfile', () => {
  it('renderiza sem erros com uma lista vazia (default prop)', () => {
    const { container } = render(<LocationInfoProfile location={[]} />);
    expect(container.querySelector('section')).toBeInTheDocument();
    expect(container.querySelector('section')?.children.length).toBe(0);
  });

  it('exibe os títulos fixos uma vez por item da lista', () => {
    render(<LocationInfoProfile location={mockInfo} />);
    expect(screen.getAllByText('city')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('state')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('country')).toHaveLength(mockInfo.length);    
  })
})    