'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ChartJS = dynamic(() => import('./ChartJS'), { ssr: false });
const PlotlyViz = dynamic(() => import('./Plotly'), { ssr: false });
const ECharts = dynamic(() => import('./ECharts'), { ssr: false });
const Vega = dynamic(() => import('./Vega'), { ssr: false });
const Leaflet = dynamic(() => import('./Leaflet'), { ssr: false });
const Diff = dynamic(() => import('./Diff'), { ssr: false });
const Pseudocode = dynamic(() => import('./Pseudocode'), { ssr: false });

export default function Visualizations() {
  const [state, setState] = useState({
    chartjs: false,
    plotly: false,
    echarts: false,
    vega: false,
    leaflet: false,
    diff: false,
    pseudocode: false,
  });

  useEffect(() => {
    setState({
      chartjs: !!document.querySelector('.language-chartjs'),
      plotly: !!document.querySelector('.language-plotly'),
      echarts: !!document.querySelector('.language-echarts'),
      vega: !!document.querySelector('.language-vega, .language-vega-lite'),
      leaflet: !!document.querySelector('.language-geojson'),
      diff: !!document.querySelector('.language-diff'),
      pseudocode: !!document.querySelector('.language-pseudocode'),
    });
  }, []);

  return (
    <>
      {state.chartjs && <ChartJS />}
      {state.plotly && <PlotlyViz />}
      {state.echarts && <ECharts />}
      {state.vega && <Vega />}
      {state.leaflet && <Leaflet />}
      {state.diff && <Diff />}
      {state.pseudocode && <Pseudocode />}
    </>
  );
}
