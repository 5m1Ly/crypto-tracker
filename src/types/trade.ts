export interface Trade {
    id: string;

    // Input Token (what you're giving/selling)
    inputTokenAbbr: string;
    inputTokenChain: string;
    inputTokenShares: number;
    inputTokenUSD: number;
    inputTokenEUR: number;
    inputTokenBTC: number;

    // Output Token (what you're receiving/buying)
    outputTokenAbbr: string;
    outputTokenChain: string;
    outputTokenShares: number;
    outputTokenUSD: number;
    outputTokenEUR: number;
    outputTokenBTC: number;

    // Trade metadata
    wallet?: string | null;
    timestamp: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface TradeFormData {
    // Input Token
    inputTokenAbbr: string;
    inputTokenChain: string;
    inputTokenShares: string;
    inputTokenUSD: string;
    inputTokenEUR: string;
    inputTokenBTC: string;

    // Output Token
    outputTokenAbbr: string;
    outputTokenChain: string;
    outputTokenShares: string;
    outputTokenUSD: string;
    outputTokenEUR: string;
    outputTokenBTC: string;

    // Trade metadata
    wallet?: string;
    date: string;
    time: string;
}
