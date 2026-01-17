'use client';

import { useTheme } from '@/lib/theme/context';
import Plotly from 'plotly.js-dist-min';
import { useEffect, useRef } from 'react';

// Dark layout extracted from plotly.py
const plotlyDarkLayout = {
  paper_bgcolor: 'rgb(17,17,17)',
  plot_bgcolor: 'rgb(17,17,17)',
  font: { color: '#f2f5fa' },
  xaxis: { gridcolor: '#283442', linecolor: '#506784', zerolinecolor: '#283442' },
  yaxis: { gridcolor: '#283442', linecolor: '#506784', zerolinecolor: '#283442' },
};

const plotlyLightLayout = {
  paper_bgcolor: 'white',
  plot_bgcolor: 'white',
  font: { color: '#2a3f5f' },
  xaxis: { gridcolor: '#EBF0F8', linecolor: '#EBF0F8', zerolinecolor: '#EBF0F8' },
  yaxis: { gridcolor: '#EBF0F8', linecolor: '#EBF0F8', zerolinecolor: '#EBF0F8' },
};

export default function PlotlyViz() {
  const plotsRef = useRef<Map<Element, HTMLElement>>(new Map());
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const elements = document.querySelectorAll('.language-plotly');

    elements.forEach((el) => {
      try {
        const json = el.textContent || '{}';
        const config = JSON.parse(json);

        // Create container if not already
        let div = plotsRef.current.get(el);
        if (!div) {
          div = document.createElement('div');
          div.style.width = '100%';
          div.style.height = '100%';
          div.className = 'plotly-container';

          const pre = el.parentElement;
          if (pre && pre.tagName === 'PRE') {
            pre.style.display = 'none';
            pre.insertAdjacentElement('afterend', div);
            plotsRef.current.set(el, div);
          }
        }

        // Apply theme layout
        const themeLayout = resolvedTheme === 'dark' ? plotlyDarkLayout : plotlyLightLayout;
        const data = Array.isArray(config) ? config : config.data || [];
        const layout = { ...themeLayout, ...(config.layout || {}) };
        const plotConfig = config.config || { responsive: true };

        Plotly.react(div, data, layout, plotConfig);
      } catch (err) {
        console.error('Failed to render Plotly', err);
      }
    });
  }, [resolvedTheme]); // Re-run when theme changes

  return null;
}
