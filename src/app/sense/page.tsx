'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { EmissionDashboard } from '@/components/dashboard/EmissionDashboard';

function SenseContent() {
  const searchParams = useSearchParams();
  const lat = parseFloat(searchParams.get('lat') || '52.5');
  const lon = parseFloat(searchParams.get('lon') || '13.4');

  return <EmissionDashboard lat={lat} lon={lon} />;
}

export default function SensePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading environmental data...</p>
        </div>
      </div>
    }>
      <SenseContent />
    </Suspense>
  );
}