export interface EmissionData {
  co: number[];
  pm25: number[];
  ozone: number[];
  timestamps: string[];
}

export interface LocationData {
  lat: number;
  lon: number;
  name?: string;
}

export interface AIInsightRequest {
  lat: number;
  lon: number;
  airData: EmissionData;
  userPrompt: string;
}

export interface AIInsightResponse {
  insight: string;
  location: LocationData;
  timestamp: string;
}