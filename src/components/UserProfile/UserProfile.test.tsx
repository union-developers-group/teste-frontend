import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { UserProfile } from './UserProfile';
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

describe('UserProfile', () => {
  it('shows loading state', () => {
    renderWithRouter(
      <UserProfile user={undefined} isLoading={true} isError={false} />
    );
    expect(screen.getByText('Loading profile...')).toBeInTheDocument();
  });

  it('shows error state', () => {
    renderWithRouter(
      <UserProfile user={undefined} isLoading={false} isError={true} />
    );
    expect(screen.getByText('User not found.')).toBeInTheDocument();
  });

  it('renders user name and title', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getAllByText('Mr')).toHaveLength(2);
  });

  it('renders back link', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    expect(screen.getByText('← Back')).toBeInTheDocument();
  });

  it('renders tabs', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    expect(screen.getByText('Info')).toBeInTheDocument();
    expect(screen.getByText('Location')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('shows Info fields by default', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Doe')).toBeInTheDocument();
    expect(screen.getAllByText('Mr')).toHaveLength(2);
    expect(screen.getByText('34')).toBeInTheDocument();
  });

  it('switches to Location tab', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    fireEvent.click(screen.getByText('Location'));
    expect(screen.getByText('123 Main St')).toBeInTheDocument();
    expect(screen.getByText('New York')).toBeInTheDocument();
    expect(screen.getByText('USA')).toBeInTheDocument();
  });

  it('switches to Login tab', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    fireEvent.click(screen.getByText('Login'));
    expect(screen.getByText('john.doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('123-456-7890')).toBeInTheDocument();
  });

  it('renders avatar', () => {
    renderWithRouter(
      <UserProfile user={mockUser} isLoading={false} isError={false} />
    );
    const img = screen.getByAltText('John Doe');
    expect(img).toHaveAttribute('src', 'https://example.com/large.jpg');
  });
});
