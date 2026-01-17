'use client';

import NinjaSearch from '@/components/shared/NinjaSearch';
import { SearchButton } from '@/components/shared/SearchButton';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { siteConfig } from '@/lib/config/site';
import { cn } from '@/lib/utils/cn';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NavbarToggle } from './NavbarToggle';
import { ProgressBar } from './ProgressBar';

/**
 * Navigation items for the header
 */
type NavItemLink = {
  title: string;
  href: string;
  nav?: boolean;
  children?: never;
};

type NavItemDropdown = {
  title: string;
  href?: never;
  nav?: boolean;
  children: { title: string; href: string }[];
};

type NavItem = NavItemLink | NavItemDropdown;

const navItems: NavItem[] = [
  { title: 'about', href: '/', nav: true },
  { title: 'blog', href: '/blog', nav: true },
  { title: 'publications', href: '/publications', nav: true },
  { title: 'projects', href: '/projects', nav: true },
  { title: 'timeline', href: '/timeline', nav: true },
  {
    title: 'more',
    nav: true,
    children: [
      { title: 'cv', href: '/cv' },
      { title: 'talks', href: '/talks' },
      { title: 'awards', href: '/awards' },
      { title: 'teaching', href: '/teaching' },
      { title: 'news', href: '/news' },
      { title: 'people', href: '/people' },
      { title: 'books', href: '/books' },
      { title: 'repositories', href: '/repositories' },
      { title: 'contact', href: '/contact' },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleDropdown = (title: string) => {
    if (openDropdown === title) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(title);
    }
  };

  return (
    <header className="relative">
      {/* Nav Bar */}
      <nav
        className={cn(
          'w-full bg-white dark:bg-gray-900 shadow-sm transition-all duration-300 z-50 border-b border-gray-100 dark:border-gray-800',
          siteConfig.navbarFixed ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        )}
        role="navigation"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-[56px] flex items-center justify-between">
          {/* Brand */}
          <div className="flex-shrink-0">
            {!isHome && (
              <Link
                href="/"
                className="text-xl font-light text-gray-800 dark:text-gray-100 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              >
                <span className="font-bold">{siteConfig.firstName}</span>
                {siteConfig.middleName && ` ${siteConfig.middleName}`}
                {siteConfig.lastName && ` ${siteConfig.lastName}`}
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="sm:hidden">
            <NavbarToggle isOpen={isMenuOpen} toggle={toggleMenu} />
          </div>

          {/* Desktop Navbar Items & Mobile Menu */}
          <div
            className={cn(
              'fixed inset-0 top-[56px] bg-white dark:bg-gray-900 sm:static sm:bg-transparent sm:flex sm:items-center sm:justify-end sm:w-auto transition-transform duration-300 ease-in-out sm:translate-x-0',
              isMenuOpen ? 'translate-x-0' : 'translate-x-full sm:transform-none'
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-center p-4 sm:p-0 gap-4 sm:gap-6 h-full overflow-y-auto sm:overflow-visible">
              <ul className="flex flex-col sm:flex-row gap-2 sm:gap-6 list-none m-0 p-0">
                {navItems.map((item) => {
                  if (item.children) {
                    const isDropdownOpen = openDropdown === item.title;
                    return (
                      <li key={item.title} className="relative group">
                        <button
                          onClick={() => toggleDropdown(item.title)}
                          className={cn(
                            'flex items-center gap-1 py-2 sm:py-0 text-gray-600 dark:text-gray-300 hover:text-orange-color dark:hover:text-orange-color font-medium transition-colors',
                            isDropdownOpen && 'text-orange-color'
                          )}
                        >
                          {item.title}
                          <svg
                            className={cn(
                              'w-4 h-4 transition-transform',
                              isDropdownOpen && 'rotate-180'
                            )}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>

                        {/* Dropdown Menu */}
                        <div
                          className={cn(
                            'sm:absolute sm:right-0 sm:mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-50 overflow-hidden transition-all',
                            isDropdownOpen ||
                              (openDropdown === null && 'sm:group-hover:block hidden')
                              ? 'block'
                              : 'hidden sm:hidden'
                          )}
                        >
                          {/* Note: In desktop hover works via CSS group-hover, but we also support click for mobile/access */}
                          {/* For pure click on desktop we can remove group-hover */}

                          {item.children.map((child) =>
                            child.title === 'divider' ? (
                              <div
                                key="divider"
                                className="h-px bg-gray-200 dark:bg-gray-700 my-1"
                              />
                            ) : (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-orange-color transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {child.title}
                              </Link>
                            )
                          )}
                        </div>
                      </li>
                    );
                  }

                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'block py-2 sm:py-0 text-gray-600 dark:text-gray-300 hover:text-orange-color dark:hover:text-orange-color font-medium transition-colors relative',
                          isActive && 'text-orange-color font-semibold'
                        )}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.title}
                        {isActive && (
                          <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-color rounded-full hidden sm:block"></span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-3 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-gray-800">
                {/* Search Toggle */}
                {siteConfig.features.search && (
                  <div className="text-gray-600 dark:text-gray-300 hover:text-orange-color transition-colors">
                    <SearchButton />
                  </div>
                )}

                {/* Theme Toggle */}
                {siteConfig.features.darkMode && (
                  <div className="scale-90 sm:scale-100">
                    <ThemeToggle />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Reading Progress Bar */}
      {siteConfig.features.progressBar && <ProgressBar />}
      <NinjaSearch />
    </header>
  );
}
