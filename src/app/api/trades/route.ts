import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

export async function GET() {
    try {
        const trades = await prisma.trade.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });
        return NextResponse.json(trades);
    } catch (error) {
        console.error('Error fetching trades:', error);
        return NextResponse.json({ error: 'Failed to fetch trades' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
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

        const trade = await prisma.trade.create({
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

        return NextResponse.json(trade, { status: 201 });
    } catch (error) {
        console.error('Error creating trade:', error);
        return NextResponse.json({ error: 'Failed to create trade' }, { status: 500 });
    }
}
