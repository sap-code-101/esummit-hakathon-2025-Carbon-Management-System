import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  airData: z.any(),
  userPrompt: z.string().min(1).max(500),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lat, lon, airData, userPrompt } = requestSchema.parse(body);

    // Mock AI response based on the prompt and data
    const mockResponse = generateMockInsight(userPrompt, lat, lon, airData);

    // In production, you would call Hugging Face API here:
    // const response = await fetch('https://api-inference.huggingface.co/models/your-model', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     inputs: `Location: ${lat}, ${lon}. Air data: ${JSON.stringify(airData)}. Question: ${userPrompt}`,
    //   }),
    // });

    return NextResponse.json({
      insight: mockResponse,
      location: { lat, lon },
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('AI API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate AI insights' },
      { status: 500 }
    );
  }
}

function generateMockInsight(prompt: string, lat: number, lon: number, airData: any): string {
  const location = getLocationName(lat, lon);

  if (prompt.toLowerCase().includes('city planner')) {
    return `As a city planner for ${location}, focus on reducing PM2.5 levels which are currently elevated at 40-55 μg/m³. Consider implementing low-emission zones, improving public transportation, and increasing green spaces. The CO levels show peak pollution during rush hours, indicating traffic-related emissions are a key concern.`;
  }

  if (prompt.toLowerCase().includes('health') || prompt.toLowerCase().includes('standards')) {
    return `Air quality in ${location} shows mixed results compared to WHO standards. PM2.5 levels (40-55 μg/m³) exceed the WHO guideline of 15 μg/m³. Ozone levels (85-105 μg/m³) are within acceptable ranges. Vulnerable populations should limit outdoor activities during peak pollution hours (3-6 PM).`;
  }

  if (prompt.toLowerCase().includes('pollution sources')) {
    return `The main pollution sources in ${location} appear to be vehicular emissions (evidenced by CO peaks during rush hours) and industrial activity. The PM2.5 pattern suggests both local sources and regional transport. Consider monitoring nearby industrial facilities and implementing stricter emission controls for vehicles.`;
  }

  return `Based on the environmental data for ${location} (${lat.toFixed(2)}, ${lon.toFixed(2)}), the air quality shows moderate pollution levels with room for improvement. The data indicates typical urban pollution patterns with peaks during high-activity periods. Regular monitoring and targeted interventions could help improve conditions.`;
}

function getLocationName(lat: number, lon: number): string {
  // Simple location mapping for demo
  if (Math.abs(lat - 52.5) < 1 && Math.abs(lon - 13.4) < 1) return 'Berlin';
  if (Math.abs(lat - 40.7) < 1 && Math.abs(lon + 74.0) < 1) return 'New York';
  if (Math.abs(lat - 37.7) < 1 && Math.abs(lon + 122.4) < 1) return 'San Francisco';
  return 'this location';
}