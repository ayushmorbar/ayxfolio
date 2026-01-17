'use client';

import { useEffect } from 'react';

/**
 * Adds a copy button to all code blocks
 * Matches al-folio copy_code.js behavior
 */
export default function CopyCode() {
  useEffect(() => {
    const codeBlocks = document.querySelectorAll('pre');

    codeBlocks.forEach((codeBlock) => {
      // Skip if already has copy button or is a special diagram
      if (
        codeBlock.parentNode &&
        (codeBlock.parentNode as HTMLElement).classList.contains('code-display-wrapper')
      ) {
        return;
      }

      // Check for excluded classes (charts, mermaid, etc.)
      if (
        codeBlock.classList.contains('mermaid') ||
        codeBlock.classList.contains('chartjs') ||
        codeBlock.classList.contains('echarts')
      ) {
        return;
      }

      // Create wrapper
      const wrapper = document.createElement('div');
      wrapper.className = 'code-display-wrapper';
      wrapper.style.position = 'relative';

      // Insert wrapper before codeBlock and move codeBlock inside
      codeBlock.parentNode?.insertBefore(wrapper, codeBlock);
      wrapper.appendChild(codeBlock);

      // Create button
      const button = document.createElement('button');
      button.className = 'copy';
      button.innerHTML = '<i class="fa-solid fa-copy"></i>';
      button.style.position = 'absolute';
      button.style.top = '0';
      button.style.right = '0';
      button.style.padding = '0.5rem';
      button.style.border = 'none';
      button.style.background = 'transparent';
      button.style.color = 'var(--global-text-color)';
      button.style.cursor = 'pointer';
      button.style.opacity = '0.5';
      button.style.transition = 'opacity 0.2s';

      button.onmouseover = () => {
        button.style.opacity = '1';
      };
      button.onmouseout = () => {
        button.style.opacity = '0.5';
      };

      button.addEventListener('click', () => {
        const code = codeBlock.querySelector('code')?.innerText || codeBlock.innerText;
        navigator.clipboard.writeText(code).then(() => {
          button.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
          setTimeout(() => {
            button.innerHTML = '<i class="fa-solid fa-copy"></i>';
          }, 3000);
        });
      });

      wrapper.appendChild(button);
    });
  }, []);

  return null;
}
