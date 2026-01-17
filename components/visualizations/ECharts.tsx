'use client';

import { useTheme } from '@/lib/theme/context';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

export default function ECharts() {
  const chartsRef = useRef<Map<Element, echarts.ECharts>>(new Map());
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const elements = document.querySelectorAll('.language-echarts');

    elements.forEach((el) => {
      try {
        const json = el.textContent || '{}';
        const option = JSON.parse(json);

        // Create container if not already
        let div = el.parentElement?.nextElementSibling as HTMLElement | null;
        if (!div || !div.classList.contains('echarts-container')) {
          div = document.createElement('div');
          div.className = 'echarts-container';
          div.style.width = '100%';
          div.style.height = '400px';

          const pre = el.parentElement;
          if (pre && pre.tagName === 'PRE') {
            pre.style.display = 'none';
            pre.insertAdjacentElement('afterend', div);
          }
        }

        // Dispose existing chart if theme changed
        const existingChart = chartsRef.current.get(el);
        if (existingChart) {
          existingChart.dispose();
        }

        // Initialize with theme
        const chart = echarts.init(div, resolvedTheme === 'dark' ? 'dark' : undefined);
        chart.setOption(option);
        chartsRef.current.set(el, chart);

        // Resize observer
        new ResizeObserver(() => chart.resize()).observe(div);
      } catch (err) {
        console.error('Failed to render ECharts', err);
      }
    });

    // Cleanup
    return () => {
      chartsRef.current.forEach((chart) => chart.dispose());
    };
  }, [resolvedTheme]); // Re-run when theme changes

  return null;
}
