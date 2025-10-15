'use client';

import dynamic from 'next/dynamic';

import { styled } from '@mui/material/styles';

// Dynamic import of ApexCharts to avoid SSR issues
const ApexChart = dynamic(() => import('react-apexcharts').then((m) => m.default), { ssr: false });

// ----------------------------------------------------------------------

const ChartRoot = styled('div')(() => ({
  '& .apexcharts-canvas': {
    // Inherit font styles
    fontFamily: 'inherit',
  },
  '& .apexcharts-tooltip': {
    // Custom tooltip styles if needed
    borderRadius: 8,
    boxShadow: '0px 8px 16px 0px rgba(145, 158, 171, 0.24)',
  },
}));

// ----------------------------------------------------------------------

export function Chart({ type, series, options, width = '100%', height, ...other }) {
  const safeOptions = {
    ...options,
    chart: {
      ...(options?.chart || {}),
      type: type || options?.chart?.type || 'line',
    },
  };

  return (
    <ChartRoot {...other}>
      <ApexChart type={type} series={series} options={safeOptions} width={width} height={height} />
    </ChartRoot>
  );
}

// ----------------------------------------------------------------------

 
