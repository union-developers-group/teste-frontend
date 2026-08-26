import Table from "./Table";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

const meta: Meta<typeof Table> = {
    title: 'Components/Table',
    component: Table,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ]
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
    args: {
        users: [
            {
                id: 'c57eecb6-6317-4c13-89ff-2aaeebde33bc',
                firstName: 'John',
                lastName: 'Doe',
                title: 'Mr',
                date: '07/04/1989',
                age: 37            
            },
             {
                id: '36592547-a21d-4c14-9d8b-5381f784e937',
                firstName: 'Jane',
                lastName: 'Smith',
                title: 'UX Designer',
                date: '2023-11-02',
                age: 32
            }
        ]
    }
};