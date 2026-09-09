import Search from "./Search";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

const meta: Meta<typeof Search> = {
    title: 'Components/Search',
    component: Search,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ]
};

export default meta;
type Story = StoryObj<typeof Search>;

export const Default: Story = {
    
};