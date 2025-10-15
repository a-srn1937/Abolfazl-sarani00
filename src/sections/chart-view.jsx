'use client';

import { useTheme } from '@mui/material/styles';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

export function ChartColumnMultiple({
  data,
  categories,
  height = 320,
  showOthers = true,
  colors,
}) {
  const theme = useTheme();

  const series = showOthers
    ? [
        {
          name: 'نظر من',
          data: data.myScores,
        },
        {
          name: 'نظر دیگران',
          data: data.othersScores,
        },
      ]
    : [
        {
          name: 'نظر من',
          data: data.myScores,
        },
      ];

  const chartOptions = useChart({
    colors: colors || [theme.palette.primary.main, theme.palette.secondary.main],
    xaxis: {
      categories,
      labels: {
        style: {
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 5,
      tickAmount: 5,
    },
    tooltip: {
      y: {
        formatter: (value) => `${value}`,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
  });

  return <Chart type="bar" series={series} options={chartOptions} height={height} />;
}
