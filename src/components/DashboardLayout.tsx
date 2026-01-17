export function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background p-4 sm:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-2">
                        The Freedom Alpha
                    </h1>
                    <p className="text-gray-400 text-lg">
                        High-Signal Financial Intelligence
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {children}
                </div>

                <footer className="pt-12 text-center text-xs text-gray-600 font-mono">
                    <p>© 2026 FREEDOM ALPHA. DEPLOYED ON VERCEL.</p>
                </footer>
            </div>
        </div>
    );
}
