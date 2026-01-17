import { getMarketCorrelation } from '@/lib/finance';
import { MarketHeat } from '@/components/MarketHeat';
import { FreedomTracker } from '@/components/FreedomTracker';
import { DashboardLayout } from '@/components/DashboardLayout';

// Force dynamic rendering since data changes daily
export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
    const marketData = await getMarketCorrelation();

    return (
        <DashboardLayout>
            <MarketHeat data={marketData} />
            <FreedomTracker />
        </DashboardLayout>
    );
}
