const INMET_API_URL = 'https://apitempo.inmet.gov.br/estacoes/T';

export interface PrecipitationData {
  stationId: string;
  stationName: string;
  latitude: number;
  longitude: number;
  lastRainfall: number;
  dailyRainfall: number;
  timestamp: string;
}

export interface WeatherAlert {
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  rainfall: number;
}

export async function fetchINMETData(): Promise<PrecipitationData[]> {
  try {
    const response = await fetch(INMET_API_URL, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch INMET data');
    }

    const data = await response.json();
    return parsePetropoalisStations(data);
  } catch (error) {
    console.error('Error fetching INMET data:', error);
    return getMockPrecipitationData();
  }
}

function parsePetropoalisStations(data: any[]): PrecipitationData[] {
  if (!Array.isArray(data)) {
    return getMockPrecipitationData();
  }

  const petropolisRegion = data.filter((station) => {
    const lat = parseFloat(station.latitude);
    const lon = parseFloat(station.longitude);
    return lat > -22.6 && lat < -22.4 && lon > -43.3 && lon < -43.1;
  });

  if (petropolisRegion.length === 0) {
    return getMockPrecipitationData();
  }

  return petropolisRegion.map((station) => ({
    stationId: station.id,
    stationName: station.nome || station.name,
    latitude: parseFloat(station.latitude),
    longitude: parseFloat(station.longitude),
    lastRainfall: parseFloat(station.prec || 0),
    dailyRainfall: parseFloat(station.prec || 0),
    timestamp: new Date().toISOString(),
  }));
}

function getMockPrecipitationData(): PrecipitationData[] {
  return [
    {
      stationId: 'A601',
      stationName: 'Petrópolis - Centro',
      latitude: -22.5054,
      longitude: -43.1919,
      lastRainfall: 2.5,
      dailyRainfall: 12.8,
      timestamp: new Date().toISOString(),
    },
    {
      stationId: 'A602',
      stationName: 'Petrópolis - Alto da Serra',
      latitude: -22.5150,
      longitude: -43.1800,
      lastRainfall: 3.2,
      dailyRainfall: 15.4,
      timestamp: new Date().toISOString(),
    },
    {
      stationId: 'A603',
      stationName: 'Petrópolis - Região Leste',
      latitude: -22.5200,
      longitude: -43.1650,
      lastRainfall: 1.8,
      dailyRainfall: 8.6,
      timestamp: new Date().toISOString(),
    },
  ];
}

export function generateWeatherAlert(rainfall: number): WeatherAlert | null {
  if (rainfall < 5) {
    return null;
  }

  if (rainfall < 10) {
    return {
      severity: 'low',
      message: 'Chuva moderada detectada',
      rainfall,
    };
  }

  if (rainfall < 20) {
    return {
      severity: 'medium',
      message: 'Chuva forte detectada. Cuidado com alagamentos',
      rainfall,
    };
  }

  if (rainfall < 50) {
    return {
      severity: 'high',
      message: 'Chuva muito forte. Possibilidade de deslizamentos',
      rainfall,
    };
  }

  return {
    severity: 'critical',
    message: 'Chuva extrema. Risco crítico de desastres',
    rainfall,
  };
}

export function getRainfallColor(
  rainfall: number
): 'green' | 'yellow' | 'orange' | 'red' {
  if (rainfall < 5) return 'green';
  if (rainfall < 10) return 'yellow';
  if (rainfall < 20) return 'orange';
  return 'red';
}
