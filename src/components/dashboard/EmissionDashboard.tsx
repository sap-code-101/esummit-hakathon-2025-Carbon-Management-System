'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin } from 'lucide-react';
import Link from 'next/link';
import { EmissionMap } from './EmissionMap';
import { ChartSection } from './ChartSection';
import { AIInsightCard } from './AIInsightCard';
import { useEmissionData } from '@/hooks/useEmissionData';

interface EmissionDashboardProps {
  lat: number;
  lon: number;
}

export function EmissionDashboard({ lat, lon }: EmissionDashboardProps) {
  const { data, isLoading, error } = useEmissionData(lat, lon);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error Loading Data</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Unable to load emission data for this location.</p>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      {/* Header */}
      <header className="px-6 py-4 bg-white/80 backdrop-blur-md border-b border-green-200/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-900">
              {lat.toFixed(4)}, {lon.toFixed(4)}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-green-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <span>Emission Heat Map</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <EmissionMap lat={lat} lon={lon} />
              </CardContent>
            </Card>

            <AIInsightCard lat={lat} lon={lon} data={data} />
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            <ChartSection data={data} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}