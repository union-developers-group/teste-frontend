import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import ProfileDetails from './ProfileDetails';
import img from '../assets/imagem.jpg';
import { Routes, Route } from 'react-router-dom'

const meta: Meta<typeof ProfileDetails> = {
    title: 'Pages/ProfileDetails',
    component: ProfileDetails,
    decorators: [
        (Story) => {
            const queryClient = new QueryClient();
            return (
                <QueryClientProvider client={queryClient}>
                    <MemoryRouter initialEntries={['/profiledetails/1']}>
                        <Routes>
                           <Route path="/profiledetails/:id" element={<Story />} />
                        </Routes>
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
type Story = StoryObj<typeof ProfileDetails>;

const mockUsers = [
   {
        picture: {thumbnail: img},
        login: { uuid: '1', username: 'goldenbutterfly789', password: 'spencer'},
        name: { title: 'Mr', first: 'John', last: 'Doe' },
        dob: { date: '1990-01-01', age: 34 },
        location: {city: 'Akron', state: 'Maryland', country: 'United States'}
    },

]

export const Default: Story = {
    parameters: {
        msw: {
            handlers: [                
                http.get('https://randomuser.me/api/', ({ request }) => {
                    
                const url = new URL(request.url);
                const id = url.searchParams.get('id');

                let results = mockUsers;

                if (id) {
                    results = mockUsers.filter((u) => u.login.uuid === id);
                }
                    return HttpResponse.json({
                        results,
                        info: { page: 1, results: results.length, seed: 'meuapp123', version: '1.4' }
                    });
                })
            ]
        }
    }
};