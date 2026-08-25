import HeaderProfile from "./HeaderProfile";
import type { Meta, StoryObj } from '@storybook/react-vite';
import img from '../assets/imagem.jpg';

const meta: Meta<typeof HeaderProfile> = {
    title: 'Components/HeaderProfile',
    component: HeaderProfile
};

export default meta;
type Story = StoryObj<typeof HeaderProfile>;

export const Default: Story = {
    args: {
        headerprops: [
            {
                imageUrl: img,
                name: 'John Doe',
                title: 'Desenvolvedor Frontend'
            }
        ]
    }
};