import LocationInfoProfile from "./LocationInfoProfile";
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof LocationInfoProfile> = {
    title: 'Components/LocationInfoProfile',
    component: LocationInfoProfile
};

export default meta;
type Story = StoryObj<typeof LocationInfoProfile>;

export const Default: Story = {
    args: {
        location: [
            {
                city: 'Akron',
                state: 'Maryland',
                country: 'United States'
            }
        ]
    }
};