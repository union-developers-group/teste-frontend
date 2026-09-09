import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NavigationMenu from './NavigationMenu';

describe('NavigationMenu', () => {
   it('renderiza os três radio buttons com os labels corretos', () => {
    render(<NavigationMenu updateTopic={jest.fn()} />);

    expect(screen.getByLabelText('Info')).toBeInTheDocument();
    expect(screen.getByLabelText('Location')).toBeInTheDocument();
    expect(screen.getByLabelText('Login')).toBeInTheDocument();
  });

  it('marca "Info" como selecionado por padrão', () => {
    render(<NavigationMenu updateTopic={jest.fn()} />);

    expect(screen.getByLabelText('Info')).toBeChecked();
    expect(screen.getByLabelText('Location')).not.toBeChecked();
    expect(screen.getByLabelText('Login')).not.toBeChecked();
  });

  it('marca "Location" ao clicar, desmarcando os demais', () => {
    render(<NavigationMenu updateTopic={jest.fn()} />);

    fireEvent.click(screen.getByLabelText('Location'));

    expect(screen.getByLabelText('Location')).toBeChecked();
    expect(screen.getByLabelText('Info')).not.toBeChecked();
    expect(screen.getByLabelText('Login')).not.toBeChecked();
  });

  it('marca "Login" ao clicar, desmarcando os demais', () => {
    render(<NavigationMenu updateTopic={jest.fn()} />);

    fireEvent.click(screen.getByLabelText('Login'));

    expect(screen.getByLabelText('Login')).toBeChecked();
    expect(screen.getByLabelText('Info')).not.toBeChecked();
    expect(screen.getByLabelText('Location')).not.toBeChecked();
  });
})    