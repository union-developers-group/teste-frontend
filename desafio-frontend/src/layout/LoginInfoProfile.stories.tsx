import LoginInfoProfile from "./LoginInfoProfile";
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof LoginInfoProfile> = {
    title: 'Components/LoginInfoProfile',
    component: LoginInfoProfile
};

export default meta;
type Story = StoryObj<typeof LoginInfoProfile>;

export const Default: Story = {
    args: {
        login: [
            {
                username: 'goldenbutterfly789',
                password: 'spencer'                
            }
        ]
    }
};