import { Header } from '@/components/layout/Header';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock config
vi.mock('@/lib/config/site', () => ({
  siteConfig: {
    navbarFixed: true,
    firstName: 'Test',
    lastName: 'User',
    features: { search: true, darkMode: true, progressBar: true },
    socials: {},
  },
}));

// Mock components
vi.mock('@/components/shared/ThemeToggle', () => ({ ThemeToggle: () => <div>ThemeToggle</div> }));
vi.mock('@/components/shared/SearchButton', () => ({
  SearchButton: () => <div>SearchButton</div>,
}));
vi.mock('@/components/layout/ProgressBar', () => ({ ProgressBar: () => <div>ProgressBar</div> }));
vi.mock('@/components/layout/NavbarToggle', () => ({
  NavbarToggle: () => <div>NavbarToggle</div>,
}));
vi.mock('@/components/shared/NinjaSearch', () => ({
  __esModule: true,
  default: () => <div>NinjaSearch</div>,
}));

describe('Header', () => {
  it('renders navigation items', () => {
    render(<Header />);
    // fs.writeFileSync(path.resolve('debug_output.html'), container.innerHTML);
    expect(screen.getByText('about')).toBeInTheDocument();
  });
});
