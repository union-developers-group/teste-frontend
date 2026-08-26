import NavigationMenu from "./NavigationMenu";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

const meta: Meta<typeof NavigationMenu> = {
    title: 'Components/NavigationMenu',
    component: NavigationMenu,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ]
};

export default meta;
type Story = StoryObj<typeof NavigationMenu>;

export const Default: Story = {
    
};