import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import Home from './Home';

const meta: Meta<typeof Home> = {
    title: 'Pages/Home',
    component: Home,
    decorators: [
        (Story) => {
            const queryClient = new QueryClient();
            return (
                <QueryClientProvider client={queryClient}>
                    <MemoryRouter>
                        <Story />
                    </MemoryRouter>
                </QueryClientProvider>
            );
        },
    ],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof Home>;

export const Default: Story = {
    parameters: {
        msw: {
            handlers: [
                http.get('https://randomuser.me/api/', () => {
                    return HttpResponse.json({
                        results: [
                            {
                                login: { uuid: '1' },
                                name: { title: 'Mr', first: 'John', last: 'Doe' },
                                dob: { date: '1990-01-01', age: 34 }
                            },
                            // mais usuários mockados
                        ],
                        info: { page: 1, results: 10, seed: 'meuapp123', version: '1.4' }
                    });
                })
            ]
        }
    }
};
