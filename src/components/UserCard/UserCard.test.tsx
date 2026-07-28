import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { UserCard } from './UserCard';
import type { User } from '../../types/user';

const mockUser: User = {
  login: { uuid: '123', username: 'john.doe' },
  name: { title: 'Mr', first: 'John', last: 'Doe' },
  email: 'john@example.com',
  phone: '123-456-7890',
  cell: '098-765-4321',
  picture: {
    large: 'https://example.com/large.jpg',
    medium: 'https://example.com/medium.jpg',
    thumbnail: 'https://example.com/thumb.jpg',
  },
  dob: { date: '1990-01-01', age: 34 },
  location: {
    street: { number: 123, name: 'Main St' },
    city: 'New York',
    state: 'NY',
    country: 'USA',
    postcode: '10001',
    coordinates: { latitude: '40.7128', longitude: '-74.0060' },
  },
  gender: 'male',
  nationality: 'US',
};

function renderWithRouter(ui: React.ReactElement) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

describe('UserCard', () => {
  it('renders user first name', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    expect(screen.getByText('John')).toBeInTheDocument();
  });

  it('renders user last name', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    expect(screen.getByText('Doe')).toBeInTheDocument();
  });

  it('renders view profile link', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    expect(screen.getByText('View profile')).toBeInTheDocument();
  });

  it('renders ID number', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders avatar thumbnail', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    const img = screen.getByAltText('John Doe');
    expect(img).toHaveAttribute('src', 'https://example.com/thumb.jpg');
  });

  it('renders age', () => {
    renderWithRouter(<UserCard user={mockUser} index={0} />);
    expect(screen.getByText('34')).toBeInTheDocument();
  });
});
