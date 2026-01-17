'use client';

import { useMemo } from 'react';

interface CorrelationChartProps {
    history: { date: string, spy: number, ewt: number }[];
}

export function CorrelationChart({ history }: CorrelationChartProps) {
    const chartData = useMemo(() => {
        if (!history.length) return { paths: { spy: '', ewt: '' }, min: 0, max: 0 };

        // Normalize to percentage change from start
        const startSpy = history[0].spy;
        const startEwt = history[0].ewt;

        const normalized = history.map(h => ({
            date: h.date,
            spyChange: ((h.spy - startSpy) / startSpy) * 100,
            ewtChange: ((h.ewt - startEwt) / startEwt) * 100,
        }));

        const allValues = normalized.flatMap(h => [h.spyChange, h.ewtChange]);
        const minVal = Math.min(...allValues);
        const maxVal = Math.max(...allValues);
        const range = maxVal - minVal || 1; // Avoid divide by zero

        // SVG Dimensions
        const width = 300;
        const height = 100;
        const padding = 5;

        // Create paths
        const createPath = (key: 'spyChange' | 'ewtChange') => {
            return normalized.map((point, i) => {
                const x = (i / (normalized.length - 1)) * width;
                // Invert Y axis for SVG (0 is top)
                // Map value to 0-1 range, then to height
                const normalizedY = (point[key] - minVal) / range;
                const y = height - (normalizedY * (height - 2 * padding) + padding);
                return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
            }).join(' ');
        };

        return {
            paths: {
                spy: createPath('spyChange'),
                ewt: createPath('ewtChange')
            },
            min: minVal,
            max: maxVal
        };
    }, [history]);

    if (!history.length) return null;

    return (
        <div className="w-full mt-6">
            <div className="flex justify-between text-[10px] text-gray-500 mb-2 font-mono uppercase tracking-wider">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500/80"></span> SPY
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500/80"></span> EWT
                </div>
            </div>

            <div className="relative h-[100px] w-full overflow-hidden">
                <svg
                    viewBox="0 0 300 100"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                >
                    {/* Zero Line (if within range) */}
                    {chartData.min < 0 && chartData.max > 0 && (
                        <line
                            x1="0"
                            y1={100 - ((0 - chartData.min) / (chartData.max - chartData.min)) * 100}
                            x2="300"
                            y2={100 - ((0 - chartData.min) / (chartData.max - chartData.min)) * 100}
                            stroke="#374151"
                            strokeWidth="1"
                            strokeDasharray="4 4"
                        />
                    )}

                    {/* SPY Path */}
                    <path
                        d={chartData.paths.spy}
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeOpacity="0.8"
                        vectorEffect="non-scaling-stroke"
                    />

                    {/* EWT Path */}
                    <path
                        d={chartData.paths.ewt}
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeOpacity="0.8"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
            <div className="flex justify-between text-[10px] text-gray-600 mt-1 font-mono">
                <span>30 DAYS AGO</span>
                <span>TODAY</span>
            </div>
        </div>
    );
}
