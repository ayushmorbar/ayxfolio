'use client';

import Script from 'next/script';
import { useEffect, useRef } from 'react';

export default function Pseudocode() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    // Function to render pseudocode
    const renderPseudocode = () => {
      // @ts-expect-error global variable
      if (typeof window.pseudocode === 'undefined') return;

      document.querySelectorAll('pre > code.language-pseudocode').forEach((elem) => {
        if (elem.getAttribute('data-processed')) return;

        const texData = elem.textContent || '';
        const parent = elem.parentElement;
        if (!parent) return;

        // Create container
        const container = document.createElement('div');
        container.className = 'pseudocode-container';
        const pseudoPre = document.createElement('pre');
        pseudoPre.className = 'pseudocode';
        pseudoPre.textContent = texData;
        pseudoPre.style.display = 'none'; // Hide raw text

        container.appendChild(pseudoPre);
        parent.replaceWith(container);

        // Render
        try {
          // @ts-expect-error global variable
          window.pseudocode.renderElement(pseudoPre);
          pseudoPre.style.display = 'block';
          elem.setAttribute('data-processed', 'true');
        } catch (e) {
          console.error('Pseudocode render error:', e);
          // Fallback: show raw code
          parent.style.display = 'block';
        }
      });
    };

    // Check recursively if script is loaded
    const check = setInterval(() => {
      // @ts-expect-error global variable
      if (typeof window.pseudocode !== 'undefined') {
        renderPseudocode();
        initialized.current = true;
        clearInterval(check);
      }
    }, 500);

    return () => clearInterval(check);
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/pseudocode@latest/build/pseudocode.min.css"
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/pseudocode@latest/build/pseudocode.min.js"
        strategy="afterInteractive"
      />
    </>
  );
}
