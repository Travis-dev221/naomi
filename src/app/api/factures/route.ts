import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const factures = await prisma.invoice.findMany({
      include: {
        client: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(factures);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la récupération des factures' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clientId, clientName, clientEmail, amount, description } = body;

    let targetClientId = clientId;

    // Si pas de clientId, on crée le client
    if (!clientId && clientName) {
      const newClient = await prisma.client.create({
        data: {
          name: clientName,
          email: clientEmail || null,
        }
      });
      targetClientId = newClient.id;
    }

    if (!targetClientId) {
      return NextResponse.json({ error: 'Un client est requis' }, { status: 400 });
    }

    // Générer un numéro de facture unique simple (ex: INV-2023-0001)
    const count = await prisma.invoice.count();
    const invoiceNumber = `INV-${new Date().getFullYear()}-${(count + 1).toString().padStart(4, '0')}`;

    const facture = await prisma.invoice.create({
      data: {
        invoiceNumber,
        amount: parseFloat(amount),
        description,
        clientId: targetClientId,
      }
    });

    return NextResponse.json(facture, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erreur lors de la création de la facture' }, { status: 500 });
  }
}
