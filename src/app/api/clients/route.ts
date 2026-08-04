import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const clients = await prisma.client.findMany({
      orderBy: {
        name: 'asc'
      }
    });
    return NextResponse.json(clients);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la récupération des clients' }, { status: 500 });
  }
}
