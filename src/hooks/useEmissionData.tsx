import { useQuery } from '@tanstack/react-query';

interface EmissionData {
  co: number[];
  pm25: number[];
  ozone: number[];
  timestamps: string[];
}

async function fetchEmissionData(lat: number, lon: number): Promise<EmissionData> {
  // Simulate API call with mock data
  await new Promise(resolve => setTimeout(resolve, 1000));

  const timestamps = ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

  return {
    co: [12, 19, 15, 25, 22, 18],
    pm25: [35, 42, 38, 55, 48, 40],
    ozone: [85, 92, 88, 105, 98, 90],
    timestamps,
  };
}

export function useEmissionData(lat: number, lon: number) {
  return useQuery({
    queryKey: ['emission-data', lat, lon],
    queryFn: () => fetchEmissionData(lat, lon),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}