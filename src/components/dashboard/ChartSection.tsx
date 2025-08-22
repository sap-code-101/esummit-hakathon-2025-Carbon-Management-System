'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Activity, Wind, Zap } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartSectionProps {
  data: any;
  isLoading: boolean;
}

export function ChartSection({ data, isLoading }: ChartSectionProps) {
  const timeLabels = ['6:00', '9:00', '12:00', '15:00', '18:00', '21:00'];

  const coData = {
    labels: timeLabels,
    datasets: [
      {
        label: 'Carbon Monoxide (μg/m³)',
        data: [12, 19, 15, 25, 22, 18],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pm25Data = {
    labels: timeLabels,
    datasets: [
      {
        label: 'PM2.5 (μg/m³)',
        data: [35, 42, 38, 55, 48, 40],
        borderColor: '#F97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const ozoneData = {
    labels: timeLabels,
    datasets: [
      {
        label: 'Ozone (μg/m³)',
        data: [85, 92, 88, 105, 98, 90],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/80 backdrop-blur-sm border-gray-200/50">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-100 rounded animate-pulse"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white/80 backdrop-blur-sm border-red-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-red-700">
            <Activity className="h-5 w-5" />
            <span>Carbon Monoxide (CO)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Line data={coData} options={chartOptions} />
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm border-orange-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-orange-700">
            <Wind className="h-5 w-5" />
            <span>PM2.5 Particles</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Line data={pm25Data} options={chartOptions} />
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-green-700">
            <Zap className="h-5 w-5" />
            <span>Ozone (O₃)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Line data={ozoneData} options={chartOptions} />
        </CardContent>
      </Card>
    </div>
  );
}