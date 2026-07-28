import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { UserList } from './UserList';
import type { User } from '../../types/user';

const mockUsers: User[] = [
  {
    login: { uuid: '1', username: 'jane' },
    name: { title: 'Ms', first: 'Jane', last: 'Smith' },
    email: 'jane@example.com',
    phone: '111-111-1111',
    cell: '222-222-2222',
    picture: {
      large: 'https://example.com/large1.jpg',
      medium: 'https://example.com/medium1.jpg',
      thumbnail: 'https://example.com/thumb1.jpg',
    },
    dob: { date: '1990-01-01', age: 34 },
    location: {
      street: { number: 1, name: 'First St' },
      city: 'CityA',
      state: 'StateA',
      country: 'CountryA',
      postcode: '11111',
      coordinates: { latitude: '40.7128', longitude: '-74.0060' },
    },
    gender: 'female',
    nationality: 'US',
  },
  {
    login: { uuid: '2', username: 'john' },
    name: { title: 'Mr', first: 'John', last: 'Doe' },
    email: 'john@example.com',
    phone: '333-333-3333',
    cell: '444-444-4444',
    picture: {
      large: 'https://example.com/large2.jpg',
      medium: 'https://example.com/medium2.jpg',
      thumbnail: 'https://example.com/thumb2.jpg',
    },
    dob: { date: '1985-05-15', age: 39 },
    location: {
      street: { number: 2, name: 'Second St' },
      city: 'CityB',
      state: 'StateB',
      country: 'CountryB',
      postcode: '22222',
      coordinates: { latitude: '40.7128', longitude: '-74.0060' },
    },
    gender: 'male',
    nationality: 'US',
  },
];

function renderWithRouter(ui: React.ReactElement) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

describe('UserList', () => {
  it('shows loading state', () => {
    renderWithRouter(
      <UserList users={[]} isLoading={true} isError={false} />
    );
    expect(screen.getByText('Loading users...')).toBeInTheDocument();
  });

  it('shows error state', () => {
    renderWithRouter(
      <UserList users={[]} isLoading={false} isError={true} />
    );
    expect(screen.getByText(/error loading users/i)).toBeInTheDocument();
  });

  it('shows not found state', () => {
    renderWithRouter(
      <UserList users={[]} isLoading={false} isError={false} />
    );
    expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();
    expect(screen.getByText('Tente novamente utilizando outro termo')).toBeInTheDocument();
  });

  it('renders list of users with table header', () => {
    renderWithRouter(
      <UserList users={mockUsers} isLoading={false} isError={false} />
    );
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('Last Name')).toBeInTheDocument();
  });
});
