'use client';

import { useTheme } from '@/lib/theme/context';
import * as Diff2Html from 'diff2html';
import 'diff2html/bundles/css/diff2html.min.css';
import { ColorSchemeType } from 'diff2html/lib/types';
import { useEffect, useRef } from 'react';

export default function Diff() {
  const containersRef = useRef<Map<Element, HTMLElement>>(new Map());
  const originalContentRef = useRef<Map<Element, string>>(new Map());
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const elements = document.querySelectorAll('.language-diff');

    elements.forEach((el) => {
      // Store original content
      if (!originalContentRef.current.has(el)) {
        originalContentRef.current.set(el, el.textContent || '');
      }

      try {
        const diffString = originalContentRef.current.get(el) || '';

        const html = Diff2Html.html(diffString, {
          drawFileList: false,
          matching: 'lines',
          outputFormat: 'side-by-side',
          colorScheme: resolvedTheme === 'dark' ? ColorSchemeType.DARK : ColorSchemeType.LIGHT,
        });

        // Create container if not already
        let div = containersRef.current.get(el);
        if (!div) {
          div = document.createElement('div');
          div.className = 'diff-container';

          const pre = el.parentElement;
          if (pre && pre.tagName === 'PRE') {
            pre.style.display = 'none';
            pre.insertAdjacentElement('afterend', div);
            containersRef.current.set(el, div);
          }
        }

        if (div) {
          div.innerHTML = html;
        }
      } catch (err) {
        console.error('Failed to render Diff2html', err);
      }
    });
  }, [resolvedTheme]); // Re-run when theme changes

  return null;
}
