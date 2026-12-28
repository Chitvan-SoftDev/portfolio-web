import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

jest.mock('gsap', () => ({
  __esModule: true,
  default: {
    registerPlugin: jest.fn(),
    context: (fn) => {
      fn();
      return { revert: jest.fn() };
    },
    from: jest.fn(),
  },
}));

jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {},
}));

jest.mock(
  'react-router-dom',
  () => ({
    BrowserRouter: ({ children }) => <>{children}</>,
  }),
  { virtual: true }
);

jest.mock('react-router-hash-link', () => ({
  HashLink: ({ children, to, smooth, scroll, ...rest }) => (
    <a href={typeof to === 'string' ? to : '#'} {...rest}>
      {children}
    </a>
  ),
}));

beforeAll(() => {
  window.matchMedia = window.matchMedia || function matchMedia() {
    return {
      matches: true,
      media: '',
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    };
  };
});

test('renders hero heading and primary sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Chitvan Singhal/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Where AI engineering meets production software/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Professional Experience/i })).toBeInTheDocument();
});

test('filters projects by category and opens case study modal', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /Automation/i }));
  expect(screen.getByText(/BKC Build Automation Tool/i)).toBeInTheDocument();
  expect(screen.getByText(/CQP Metrics Automation/i)).toBeInTheDocument();
  expect(screen.queryByText(/Antiqzy: AI Antique Identifier/i)).not.toBeInTheDocument();

  const caseStudyButtons = screen.getAllByRole('button', { name: /Case Study/i });
  fireEvent.click(caseStudyButtons[0]);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByText(/Architecture Flow/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Close case study modal/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('switches hero console tabs and opens command palette', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: 'profile.json' }));
  expect(screen.getByText(/insecto_pipeline/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Open command palette/i }));
  expect(screen.getByRole('dialog', { name: /Command palette/i })).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog', { name: /Command palette/i })).not.toBeInTheDocument();
});

test('switches desktop experience timeline and mobile accordion cleanly', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /Intel Corporation/i }));
  expect(screen.getByRole('tabpanel', { name: /Software Developer Intern at Intel Corporation/i })).toBeInTheDocument();
});

test('toggles between dark and light theme and persists preference', () => {
  window.localStorage.clear();
  document.documentElement.setAttribute('data-theme', 'dark');
  render(<App />);

  const [headerToggle] = screen.getAllByRole('button', { name: /Switch to light mode/i });
  fireEvent.click(headerToggle);
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  expect(window.localStorage.getItem('portfolio-theme')).toBe('light');

  const [darkToggle] = screen.getAllByRole('button', { name: /Switch to dark mode/i });
  fireEvent.click(darkToggle);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');
});

test('builds Gmail compose link and mailto fallback from composer inputs', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Let us talk AI!' } });

  const gmailLink = screen.getByRole('link', { name: /Open in Gmail/i });
  expect(gmailLink.getAttribute('href')).toContain('mail.google.com/mail/?view=cm');
  expect(gmailLink.getAttribute('href')).toContain('singhalchitvan5%40gmail.com');
  expect(gmailLink.getAttribute('href')).toContain('Alex');
  expect(gmailLink.getAttribute('href')).toContain('Let%20us%20talk%20AI!');

  const fallbackLink = screen.getByRole('link', { name: /Open default mail app/i });
  expect(fallbackLink.getAttribute('href')).toMatch(/^mailto:/);
});
