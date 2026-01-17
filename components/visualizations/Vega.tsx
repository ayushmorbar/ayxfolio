'use client';

import { useTheme } from '@/lib/theme/context';
import { useEffect, useRef } from 'react';
import embed, { VisualizationSpec } from 'vega-embed';

export default function Vega() {
  const containersRef = useRef<Map<Element, HTMLElement>>(new Map());
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const vegaElements = document.querySelectorAll('.language-vega, .language-vega-lite');

    vegaElements.forEach((el) => {
      try {
        const json = el.textContent || '{}';
        const spec = JSON.parse(json) as VisualizationSpec;

        // Create container if not already
        let div = containersRef.current.get(el);
        if (!div) {
          div = document.createElement('div');
          div.style.width = '100%';
          div.className = 'vega-container';

          const pre = el.parentElement;
          if (pre && pre.tagName === 'PRE') {
            pre.style.display = 'none';
            pre.insertAdjacentElement('afterend', div);
            containersRef.current.set(el, div);
          }
        } else {
          // Clear for re-render
          div.innerHTML = '';
        }

        // Render with theme
        embed(div, spec, {
          actions: false,
          theme: resolvedTheme === 'dark' ? 'dark' : undefined,
        });
      } catch (err) {
        console.error('Failed to render Vega', err);
      }
    });
  }, [resolvedTheme]); // Re-run when theme changes

  return null;
}
