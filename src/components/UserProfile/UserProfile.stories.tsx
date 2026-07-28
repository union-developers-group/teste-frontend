import type { Meta, StoryObj } from '@storybook/react';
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
    large: 'https://randomuser.me/api/portraits/men/1.jpg',
    medium: 'https://randomuser.me/api/portraits/med/men/1.jpg',
    thumbnail: 'https://randomuser.me/api/portraits/thumb/men/1.jpg',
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

const meta = {
  title: 'Components/UserProfile',
  component: UserProfile,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
} satisfies Meta<typeof UserProfile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {
  args: {
    user: undefined,
    isLoading: true,
    isError: false,
  },
};

export const NotFound: Story = {
  args: {
    user: undefined,
    isLoading: false,
    isError: true,
  },
};

export const WithUser: Story = {
  args: {
    user: mockUser,
    isLoading: false,
    isError: false,
  },
};
