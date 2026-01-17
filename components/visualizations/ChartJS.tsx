'use client';

import Chart from 'chart.js/auto';
import { useEffect, useRef } from 'react';

export default function ChartJS() {
  const processedRef = useRef(new Set<Element>());

  useEffect(() => {
    const elements = document.querySelectorAll('.language-chartjs');
    elements.forEach((el) => {
      if (processedRef.current.has(el)) return;
      processedRef.current.add(el);

      try {
        const json = el.textContent || '{}';
        const config = JSON.parse(json);

        // Ensure container
        const canvas = document.createElement('canvas');
        canvas.style.maxWidth = '100%';
        canvas.style.height = 'auto'; // auto height for aspect ratio

        // Find the <pre> tag to replace
        const pre = el.parentElement;
        if (pre && pre.tagName === 'PRE') {
          pre.replaceWith(canvas);
          new Chart(canvas, config);
        }
      } catch (err) {
        console.error('Failed to render Chart.js', err);
      }
    });
  }, []);

  return null;
}
