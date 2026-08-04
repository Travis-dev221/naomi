import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la récupération des demandes' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, clientName, clientEmail, clientPhone, details } = body;

    if (!type || !clientName || !clientEmail) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 });
    }

    const booking = await prisma.booking.create({
      data: {
        type, // "BOOKING" or "QUOTE"
        clientName,
        clientEmail,
        clientPhone: clientPhone || null,
        details: details || "",
      }
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erreur lors de la création de la demande' }, { status: 500 });
  }
}
