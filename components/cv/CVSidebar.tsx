/**
 * CV Sidebar Component
 * Sticky navigation for CV sections (like al-folio)
 */

'use client';

import { useEffect, useState } from 'react';

interface CVSection {
  title: string;
  type: string;
}

interface CVSidebarProps {
  sections: CVSection[];
}

export function CVSidebar({ sections }: CVSidebarProps) {
  const [activeSection, setActiveSection] = useState<string>('');

  // Generate slug from title
  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .trim();

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map((s) => ({
        id: slugify(s.title),
        el: document.getElementById(slugify(s.title)),
      }));

      // Find the section that's currently in view
      for (const { id, el } of sectionElements) {
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom > 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (title: string) => {
    const id = slugify(title);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <aside className="hidden lg:block w-64 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto pr-4">
      <nav className="mb-8">
        <ul className="space-y-1 border-l-2 border-gray-200 dark:border-gray-700 ml-2">
          {sections.map((section) => {
            const id = slugify(section.title);
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(section.title)}
                  className={`block w-full text-left px-4 py-2 text-sm transition-all duration-200 border-l-2 -ml-[2px] ${
                    isActive
                      ? 'border-orange-color text-orange-color font-bold bg-orange-50 dark:bg-orange-900/10'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {section.title}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* PDF Download Button */}
      <div className="text-center">
        <a
          href="/pdf/cv.pdf"
          className="inline-flex items-center justify-center px-4 py-2 border border-orange-color text-orange-color bg-transparent hover:bg-orange-color hover:text-white dark:hover:text-white rounded-lg transition-colors font-medium text-sm w-full"
          target="_blank"
        >
          <i className="fas fa-file-pdf mr-2" />
          Download PDF
        </a>
      </div>
    </aside>
  );
}
