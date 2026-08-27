import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import Table from './Table';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  date: string;
  age: number;
}

const mockUsers: User[] = [
  { id: '1', firstName: 'Ana', lastName: 'Souza', title: 'Dev', date: '2024-01-01', age: 28 },
  { id: '2', firstName: 'Bruno', lastName: 'Lima', title: 'QA', date: '2024-02-15', age: 34 },
];

const renderWithRouter = (users: User[]) => {
  return render(
    <MemoryRouter>
      <Table users={users} />
    </MemoryRouter>
  );
};


describe('Table', () => {
   it('renderiza o cabeçalho corretamente', () => {
    renderWithRouter([]);
    ['ID', 'First Name', 'Last Name', 'Title', 'Date', 'Age', 'Actions'].forEach((header) => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });
  });

  it('renderiza uma linha para cada usuário', () => {
    renderWithRouter(mockUsers);
    const rows = screen.getAllByRole('row');    
    expect(rows).toHaveLength(mockUsers.length + 1);
  });  

  it('exibe os dados de cada usuário corretamente', () => {
    renderWithRouter(mockUsers);
    mockUsers.forEach((user) => {
      expect(screen.getByText(user.firstName)).toBeInTheDocument();
      expect(screen.getByText(user.lastName)).toBeInTheDocument();
      expect(screen.getByText(user.title)).toBeInTheDocument();
      expect(screen.getByText(user.date)).toBeInTheDocument();
      expect(screen.getByText(String(user.age))).toBeInTheDocument();
    });
  });
})    