'use client';

import { useTheme } from '@/lib/theme/context';
import mermaid from 'mermaid';
import { useEffect, useRef } from 'react';

export default function Mermaid() {
  const { resolvedTheme } = useTheme();
  const originalContentRef = useRef<Map<Element, string>>(new Map());

  useEffect(() => {
    // Mermaid theme mapping: light = 'default', dark = 'dark'
    const mermaidTheme = resolvedTheme === 'dark' ? 'dark' : 'default';

    mermaid.initialize({
      startOnLoad: false,
      theme: mermaidTheme,
      securityLevel: 'loose',
    });

    // Find all mermaid elements
    const elements = document.querySelectorAll('.language-mermaid');

    elements.forEach(async (el) => {
      // Store original content on first render
      if (!originalContentRef.current.has(el)) {
        originalContentRef.current.set(el, el.textContent || '');
      }

      // Get original code to re-render
      const code = originalContentRef.current.get(el) || '';

      // Clear data-processed to allow re-render
      el.removeAttribute('data-processed');
      el.innerHTML = code;
    });

    // Run mermaid on all elements
    mermaid.run({
      querySelector: '.language-mermaid',
    });
  }, [resolvedTheme]); // Re-run when theme changes

  return null;
}
