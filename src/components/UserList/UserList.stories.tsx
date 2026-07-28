import type { Meta, StoryObj } from '@storybook/react';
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
      large: 'https://randomuser.me/api/portraits/women/1.jpg',
      medium: 'https://randomuser.me/api/portraits/med/women/1.jpg',
      thumbnail: 'https://randomuser.me/api/portraits/thumb/women/1.jpg',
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
      large: 'https://randomuser.me/api/portraits/men/1.jpg',
      medium: 'https://randomuser.me/api/portraits/med/men/1.jpg',
      thumbnail: 'https://randomuser.me/api/portraits/thumb/men/1.jpg',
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

const meta = {
  title: 'Components/UserList',
  component: UserList,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
} satisfies Meta<typeof UserList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {
  args: {
    users: [],
    isLoading: true,
    isError: false,
  },
};

export const Error: Story = {
  args: {
    users: [],
    isLoading: false,
    isError: true,
  },
};

export const NotFound: Story = {
  args: {
    users: [],
    isLoading: false,
    isError: false,
  },
};

export const WithUsers: Story = {
  args: {
    users: mockUsers,
    isLoading: false,
    isError: false,
  },
};
