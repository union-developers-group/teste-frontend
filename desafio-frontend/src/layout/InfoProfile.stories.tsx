import InfoProfile from "./InfoProfile";
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof InfoProfile> = {
    title: 'Components/InfoProfile',
    component: InfoProfile
};

export default meta;
type Story = StoryObj<typeof InfoProfile>;

export const Default: Story = {
    args: {
        information: [
            {
                firstName: 'John',
                lastName: 'Doe',
                title: 'Mr',
                date: '07/04/1989',
                age: 37
            }
        ]
    }
};

