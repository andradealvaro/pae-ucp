import { NextRequest, NextResponse } from 'next/server';

const mockReports = [
  {
    id: '1',
    latitude: -22.5054,
    longitude: -43.1919,
    type: 'flooding',
    title: 'Alagamento na Rua Principal',
    severity: 'high',
  },
  {
    id: '2',
    latitude: -22.5150,
    longitude: -43.1800,
    type: 'landslide',
    title: 'Deslizamento no Bairro Alto',
    severity: 'critical',
  },
];

export async function GET() {
  try {
    return NextResponse.json(mockReports);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao buscar relatórios' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const latitude = Number(body.latitude);
    const longitude = Number(body.longitude);

    if (!body.title || Number.isNaN(latitude) || Number.isNaN(longitude)) {
      return NextResponse.json(
        { error: 'Dados inválidos' },
        { status: 400 }
      );
    }

    const newReport = {
      id: String(Date.now()),
      title: body.title,
      description: body.description || '',
      type: body.type,
      severity: body.severity,
      latitude,
      longitude,
    };

    mockReports.push(newReport);

    return NextResponse.json(newReport, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao criar relatório' },
      { status: 400 }
    );
  }
}
