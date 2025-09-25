import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50">
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col gap-8 items-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Crypto Portfolio Tracker
                        </h1>
                        <p className="text-lg text-gray-600 mb-8">
                            Track your cryptocurrency trades and manage your portfolio
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 w-full max-w-sm">
                        <Link
                            href="/trades"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg text-center transition-colors"
                        >
                            View My Trades
                        </Link>
                        <Link
                            href="/trades"
                            className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg text-center transition-colors"
                        >
                            Add New Trade
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-xl font-semibold mb-3 text-gray-900">Quick Stats</h2>
                            <p className="text-gray-600">View your portfolio performance and trade statistics</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-xl font-semibold mb-3 text-gray-900">Recent Activity</h2>
                            <p className="text-gray-600">Check your latest trades and market updates</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
