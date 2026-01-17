'use client';

import { useState, useMemo } from 'react';
import { Coins, Target, Lock, Unlock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FreedomTracker() {
    const [currentAssets, setCurrentAssets] = useState<string>('50000'); // Default demo values
    const [targetGoal, setTargetGoal] = useState<string>('1000000');

    const progress = useMemo(() => {
        const current = parseFloat(currentAssets) || 0;
        const target = parseFloat(targetGoal) || 1;
        return Math.min(100, Math.max(0, (current / target) * 100));
    }, [currentAssets, targetGoal]);

    return (
        <div className="p-6 rounded-2xl bg-freedom-gray/50 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
                    {progress >= 100 ? <Unlock className="w-5 h-5 text-freedom-green" /> : <Lock className="w-5 h-5" />}
                    Freedom Tracker
                </h3>
                <span className="text-xs font-mono text-gray-400">GOAL PROGRESS</span>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-3xl font-bold text-white tracking-tighter">
                        {progress.toFixed(1)}%
                    </span>
                    <span className="text-sm text-gray-400 mb-1">COMPLETED</span>
                </div>
                <div className="h-4 bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
                    <div
                        className="h-full bg-freedom-green shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                    {/* Subtle grid lines on progress bar */}
                    <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-20" />
                </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs text-gray-500 font-medium flex items-center gap-2">
                        <Coins className="w-3 h-3" /> CURRENT INVESTABLE
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                        <input
                            type="number"
                            value={currentAssets}
                            onChange={(e) => setCurrentAssets(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-7 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-freedom-green/50 transition-colors"
                            placeholder="0.00"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs text-gray-500 font-medium flex items-center gap-2">
                        <Target className="w-3 h-3" /> FREEDOM GOAL
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                        <input
                            type="number"
                            value={targetGoal}
                            onChange={(e) => setTargetGoal(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-7 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-freedom-green/50 transition-colors"
                            placeholder="1,000,000"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
