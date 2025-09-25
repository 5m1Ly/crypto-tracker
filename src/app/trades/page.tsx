'use client';

import { useState, useEffect } from 'react';
import { Trade, TradeFormData } from '@/types/trade';

export default function TradesPage() {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
    const [formData, setFormData] = useState<TradeFormData>({
        // Input Token
        inputTokenAbbr: '',
        inputTokenChain: '',
        inputTokenShares: '',
        inputTokenUSD: '',
        inputTokenEUR: '',
        inputTokenBTC: '',

        // Output Token
        outputTokenAbbr: '',
        outputTokenChain: '',
        outputTokenShares: '',
        outputTokenUSD: '',
        outputTokenEUR: '',
        outputTokenBTC: '',

        // Trade metadata
        wallet: '',
        date: new Date().toISOString().slice(0, 10), // Current date (YYYY-MM-DD)
        time: new Date().toTimeString().slice(0, 8), // Current time (HH:MM:SS)
    });

    useEffect(() => {
        fetchTrades();
    }, []);

    const fetchTrades = async () => {
        try {
            const response = await fetch('/api/trades');
            if (response.ok) {
                const data = await response.json();
                setTrades(data);
            }
        } catch (error) {
            console.error('Error fetching trades:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const url = editingTrade ? `/api/trades/${editingTrade.id}` : '/api/trades';
            const method = editingTrade ? 'PUT' : 'POST';

            // Combine date and time into a single timestamp
            const combinedTimestamp = `${formData.date}T${formData.time}`;
            const submitData = {
                ...formData,
                timestamp: combinedTimestamp
            };

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData),
            });

            if (response.ok) {
                await fetchTrades();
                resetForm();
            }
        } catch (error) {
            console.error('Error saving trade:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this trade?')) return;

        try {
            const response = await fetch(`/api/trades/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                await fetchTrades();
            }
        } catch (error) {
            console.error('Error deleting trade:', error);
        }
    };

    const handleEdit = (trade: Trade) => {
        setEditingTrade(trade);
        setFormData({
            inputTokenAbbr: trade.inputTokenAbbr,
            inputTokenChain: trade.inputTokenChain,
            inputTokenShares: trade.inputTokenShares.toString(),
            inputTokenUSD: trade.inputTokenUSD.toString(),
            inputTokenEUR: trade.inputTokenEUR.toString(),
            inputTokenBTC: trade.inputTokenBTC.toString(),
            outputTokenAbbr: trade.outputTokenAbbr,
            outputTokenChain: trade.outputTokenChain,
            outputTokenShares: trade.outputTokenShares.toString(),
            outputTokenUSD: trade.outputTokenUSD.toString(),
            outputTokenEUR: trade.outputTokenEUR.toString(),
            outputTokenBTC: trade.outputTokenBTC.toString(),
            wallet: trade.wallet || '',
            date: new Date(trade.timestamp).toISOString().slice(0, 10),
            time: new Date(trade.timestamp).toTimeString().slice(0, 8),
        });
        setShowForm(true);
    };

    const resetForm = () => {
        setFormData({
            inputTokenAbbr: '',
            inputTokenChain: '',
            inputTokenShares: '',
            inputTokenUSD: '',
            inputTokenEUR: '',
            inputTokenBTC: '',
            outputTokenAbbr: '',
            outputTokenChain: '',
            outputTokenShares: '',
            outputTokenUSD: '',
            outputTokenEUR: '',
            outputTokenBTC: '',
            wallet: '',
            date: new Date().toISOString().slice(0, 10),
            time: new Date().toTimeString().slice(0, 8),
        });
        setShowForm(false);
        setEditingTrade(null);
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (date: string | Date) => {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date(date));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl">Loading trades...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">My Crypto Swaps</h1>
                                <p className="text-gray-600 mt-1">Track your cryptocurrency swaps and token exchanges</p>
                            </div>
                            <button
                                onClick={() => setShowForm(!showForm)}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${showForm
                                    ? 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl'
                                    }`}
                            >
                                {showForm ? (
                                    <>❌ Cancel</>
                                ) : (
                                    <>➕ Add New Swap</>
                                )}
                            </button>
                        </div>

                        {/* Swap Form */}
                        {showForm && (
                            <div className="mb-8 bg-white border border-gray-200 rounded-lg shadow-sm">
                                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-xl font-semibold text-gray-900">
                                            {editingTrade ? '✏️ Edit Swap' : '➕ Add New Swap'}
                                        </h2>
                                        <div className="text-sm text-gray-500">
                                            * Required fields
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Swap Metadata */}
                                        <div>
                                            <h3 className="text-lg font-medium text-blue-900 mb-3 flex items-center">
                                                📊 Swap Details
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                                <div className='col-span-3'>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Wallet Address
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="0x1234... or wallet name"
                                                        value={formData.wallet}
                                                        onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                                                    />
                                                    <p className="text-xs text-gray-500 mt-1">Which wallet performed this swap?</p>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Date *
                                                    </label>
                                                    <input
                                                        type="date"
                                                        required
                                                        value={formData.date}
                                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                                    />
                                                    <p className="text-xs text-gray-500 mt-1">What date did this swap occur?</p>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Time *
                                                    </label>
                                                    <input
                                                        type="time"
                                                        step="1"
                                                        required
                                                        value={formData.time}
                                                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                                    />
                                                    <p className="text-xs text-gray-500 mt-1">What time did this swap occur? (HH:MM:SS)</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Input Token - What you gave */}
                                        <div>
                                            <h3 className="text-lg font-medium text-red-900 mb-3 flex items-center">
                                                📤 Input Token (What you gave)
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-9 gap-4">
                                                {/* Row 1: Symbol (spans 3 cols) and Shares header (spans 6 cols) */}
                                                <div className="lg:col-span-3">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Symbol *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="USDT, BTC, ETH"
                                                        value={formData.inputTokenAbbr}
                                                        onChange={(e) => setFormData({ ...formData, inputTokenAbbr: e.target.value.toUpperCase() })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                <div className="lg:col-span-6">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Shares *
                                                    </label>
                                                    <input
                                                        type="number"
                                                        step="any"
                                                        required
                                                        placeholder="100.00"
                                                        value={formData.inputTokenShares}
                                                        onChange={(e) => setFormData({ ...formData, inputTokenShares: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                {/* Row 2: Chain (spans 3 cols), BTC (spans 2 cols), EUR (spans 2 cols), USD (spans 2 cols) */}
                                                <div className="lg:col-span-3">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Chain *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Ethereum, BSC, Bitcoin"
                                                        value={formData.inputTokenChain}
                                                        onChange={(e) => setFormData({ ...formData, inputTokenChain: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        BTC *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">₿</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="0.000025"
                                                            value={formData.inputTokenBTC}
                                                            onChange={(e) => setFormData({ ...formData, inputTokenBTC: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        EUR *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">€</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="0.95"
                                                            value={formData.inputTokenEUR}
                                                            onChange={(e) => setFormData({ ...formData, inputTokenEUR: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        USD *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">$</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="1.00"
                                                            value={formData.inputTokenUSD}
                                                            onChange={(e) => setFormData({ ...formData, inputTokenUSD: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Output Token - What you received */}
                                        <div>
                                            <h3 className="text-lg font-medium text-green-900 mb-3 flex items-center">
                                                📥 Output Token (What you received)
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-9 gap-4">
                                                {/* Row 1: Symbol (spans 3 cols) and Shares header (spans 6 cols) */}
                                                <div className="lg:col-span-3">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Symbol *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="ETH, BTC, SOL"
                                                        value={formData.outputTokenAbbr}
                                                        onChange={(e) => setFormData({ ...formData, outputTokenAbbr: e.target.value.toUpperCase() })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                <div className="lg:col-span-6">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Shares *
                                                    </label>
                                                    <input
                                                        type="number"
                                                        step="any"
                                                        required
                                                        placeholder="2.5"
                                                        value={formData.outputTokenShares}
                                                        onChange={(e) => setFormData({ ...formData, outputTokenShares: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                {/* Row 2: Chain (spans 3 cols), BTC (spans 2 cols), EUR (spans 2 cols), USD (spans 2 cols) */}
                                                <div className="lg:col-span-3">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Chain *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Ethereum, Solana, Bitcoin"
                                                        value={formData.outputTokenChain}
                                                        onChange={(e) => setFormData({ ...formData, outputTokenChain: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
                                                    />
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        BTC *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">₿</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="0.055"
                                                            value={formData.outputTokenBTC}
                                                            onChange={(e) => setFormData({ ...formData, outputTokenBTC: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        EUR *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">€</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="2300.00"
                                                            value={formData.outputTokenEUR}
                                                            onChange={(e) => setFormData({ ...formData, outputTokenEUR: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="lg:col-span-2">
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        USD *
                                                    </label>
                                                    <div className="relative">
                                                        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-500 text-lg">$</span>
                                                        <input
                                                            type="number"
                                                            step="any"
                                                            required
                                                            placeholder="2500.00"
                                                            value={formData.outputTokenUSD}
                                                            onChange={(e) => setFormData({ ...formData, outputTokenUSD: e.target.value })}
                                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg font-mono text-gray-900 placeholder-gray-400"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>



                                        {/* Form Actions */}
                                        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                                            <button
                                                type="submit"
                                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
                                            >
                                                {editingTrade ? '💾 Update Swap' : '✅ Save Swap'}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={resetForm}
                                                className="flex-1 sm:flex-none bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                                            >
                                                ❌ Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {/* Swap History */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Swap History</h2>
                            {trades.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">
                                    No swaps yet. Add your first swap to get started!
                                </p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Date
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    From → To
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Input Amount
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Output Amount
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Value (USD)
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Wallet
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {trades.map((trade) => (
                                                <tr key={trade.id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {formatDate(trade.timestamp)}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <div className="flex items-center space-x-2">
                                                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-mono">
                                                                {trade.inputTokenAbbr}
                                                            </span>
                                                            <span className="text-gray-400">→</span>
                                                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-mono">
                                                                {trade.outputTokenAbbr}
                                                            </span>
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1">
                                                            {trade.inputTokenChain} → {trade.outputTokenChain}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        <div className="font-mono">{trade.inputTokenShares.toLocaleString()}</div>
                                                        <div className="text-xs text-gray-500">{formatCurrency(trade.inputTokenUSD)}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        <div className="font-mono">{trade.outputTokenShares.toLocaleString()}</div>
                                                        <div className="text-xs text-gray-500">{formatCurrency(trade.outputTokenUSD)}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        <div className="font-semibold">
                                                            {formatCurrency(trade.inputTokenShares * trade.inputTokenUSD)}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            ≈ €{(trade.inputTokenShares * trade.inputTokenEUR).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {trade.wallet || '-'}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <button
                                                            onClick={() => handleEdit(trade)}
                                                            className="text-blue-600 hover:text-blue-900 mr-3"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(trade.id)}
                                                            className="text-red-600 hover:text-red-900"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
