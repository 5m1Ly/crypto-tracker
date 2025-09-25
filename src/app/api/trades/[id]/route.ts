import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await prisma.trade.delete({
            where: {
                id: params.id,
            },
        });

        return NextResponse.json({ message: 'Trade deleted successfully' });
    } catch (error) {
        console.error('Error deleting trade:', error);
        return NextResponse.json({ error: 'Failed to delete trade' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const {
            inputTokenAbbr,
            inputTokenChain,
            inputTokenShares,
            inputTokenUSD,
            inputTokenEUR,
            inputTokenBTC,
            outputTokenAbbr,
            outputTokenChain,
            outputTokenShares,
            outputTokenUSD,
            outputTokenEUR,
            outputTokenBTC,
            wallet,
            timestamp
        } = body;

        const trade = await prisma.trade.update({
            where: {
                id: params.id,
            },
            data: {
                inputTokenAbbr,
                inputTokenChain,
                inputTokenShares: parseFloat(inputTokenShares),
                inputTokenUSD: parseFloat(inputTokenUSD),
                inputTokenEUR: parseFloat(inputTokenEUR),
                inputTokenBTC: parseFloat(inputTokenBTC),
                outputTokenAbbr,
                outputTokenChain,
                outputTokenShares: parseFloat(outputTokenShares),
                outputTokenUSD: parseFloat(outputTokenUSD),
                outputTokenEUR: parseFloat(outputTokenEUR),
                outputTokenBTC: parseFloat(outputTokenBTC),
                wallet: wallet || null,
                timestamp: new Date(timestamp),
            },
        });

        return NextResponse.json(trade);
    } catch (error) {
        console.error('Error updating trade:', error);
        return NextResponse.json({ error: 'Failed to update trade' }, { status: 500 });
    }
}
