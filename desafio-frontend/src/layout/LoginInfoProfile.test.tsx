import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoginInfoProfile from './LoginInfoProfile';

interface LoginInfo{
   username: string;
   password: string;   
}
const mockInfo: LoginInfo[] = [
  { username: 'goldenbutterfly789', password: 'spencer'}  
];

describe('InfoProfile', () => {
  it('renderiza sem erros com uma lista vazia (default prop)', () => {
    const { container } = render(<LoginInfoProfile login={[]} />);
    expect(container.querySelector('section')).toBeInTheDocument();
    expect(container.querySelector('section')?.children.length).toBe(0);
  });

  it('exibe os títulos fixos uma vez por item da lista', () => {
    render(<LoginInfoProfile login={mockInfo} />);
    expect(screen.getAllByText('username')).toHaveLength(mockInfo.length);
    expect(screen.getAllByText('password')).toHaveLength(mockInfo.length);       
  })
})    