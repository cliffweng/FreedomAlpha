import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type CorrelationResult } from '@/lib/finance';
import { CorrelationChart } from './CorrelationChart';

interface MarketHeatProps {
    data: CorrelationResult;
}

export function MarketHeat({ data }: MarketHeatProps) {
    const { correlation, status, history } = data;
    const isCoupled = correlation > 0.8;
    const isDiversified = correlation < 0.3;

    // Determine color based on status (Diversified = Green/Good, Coupled = Red/Warning)
    const statusColor = isDiversified
        ? 'text-freedom-green'
        : isCoupled
            ? 'text-red-500'
            : 'text-yellow-500';

    const borderColor = isDiversified
        ? 'border-freedom-green/20'
        : isCoupled
            ? 'border-red-500/20'
            : 'border-yellow-500/20';

    return (
        <div className={cn("p-6 rounded-2xl bg-freedom-gray/50 border backdrop-blur-sm", borderColor)}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Market Heat
                </h3>
                <span className={cn("text-xs font-mono px-2 py-1 rounded bg-black/40", statusColor)}>
                    {status.toUpperCase()}
                </span>
            </div>

            <div className="flex flex-col items-center justify-center py-4">
                <div className="text-5xl font-bold tracking-tighter text-white mb-2">
                    {correlation.toFixed(2)}
                </div>
                <div className="text-sm text-gray-400">Pearson Correlation (SPY vs EWT)</div>
            </div>

            <div className="mt-4 text-xs text-gray-500 text-center mb-4">
                30-Day Rolling Window
            </div>

            {history && <CorrelationChart history={history} />}
        </div>
    );
}
