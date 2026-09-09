import {render, screen} from '@testing-library/react'
import '@testing-library/jest-dom'
import HeaderProfile from './HeaderProfile'
import type { ComponentProps } from 'react';

jest.mock('motion/react', () => ({
  motion: {
    img: (props: ComponentProps<'img'>) => <img {...props} />,
  },
}));

const mockData = [
  { imageUrl: '../assets/imagem.jpg', name: 'Ana Souza', title: 'Frontend Developer' },  
];

describe('HeaderProfile', () => {
  it('renderiza um item para cada elemento do array', () => {
     render(<HeaderProfile headerprops={mockData} />);
     const images = screen.getAllByRole('img');
     expect(images).toHaveLength(mockData.length);
   });
   
   it('renderiza a imagem com o src correto', () => {
        render(<HeaderProfile headerprops={mockData} />);
        const images = screen.getAllByRole('img');
        images.forEach((img, index) => {
        expect(img).toHaveAttribute('src', mockData[index].imageUrl);
        });
    });
   
    it('gera um snapshot consistente', () => {
        const { container } = render(<HeaderProfile headerprops={mockData} />);
        expect(container).toMatchSnapshot();
    });
});

