import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TP JSX et Composition heading', () => {
  render(<App />);
  const heading = screen.getByText('TP JSX et Composition');
  expect(heading).toBeInTheDocument();
});

test('renders JSXDemo component', () => {
  render(<App />);
  expect(screen.getByText('Bonjour JSX')).toBeInTheDocument();
  expect(screen.getByText('Bonjour JavaScript pur')).toBeInTheDocument();
});

test('renders ButtonWithLogging component', () => {
  render(<App />);
  expect(screen.getByText('Cliquer ici')).toBeInTheDocument();
});

test('renders DataLoader component with list', () => {
  render(<App />);
  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('Bob')).toBeInTheDocument();
  expect(screen.getByText('Charlie')).toBeInTheDocument();
});

test('renders Counter component', () => {
  render(<App />);
  expect(screen.getByText('Compteur : 0')).toBeInTheDocument();
});
