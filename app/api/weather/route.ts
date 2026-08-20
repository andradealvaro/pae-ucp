import { NextResponse } from 'next/server';
import { fetchINMETData } from '@/lib/meteorological';

export async function GET() {
  try {
    const precipitationData = await fetchINMETData();

    return NextResponse.json({
      success: true,
      data: precipitationData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch weather data',
      },
      { status: 500 }
    );
  }
}
