import { bots, BotId } from '@/lib/bots';
import { ChatInterface } from '@/components/ChatInterface';
import { redirect } from 'next/navigation';

interface BotPageProps {
    params: Promise<{
        botId: string;
    }>;
}

// Generate static params for all bots
export function generateStaticParams() {
    return bots.map((bot) => ({
        botId: bot.id,
    }));
}

export default async function BotPage({ params }: BotPageProps) {
    const resolvedParams = await params;
    const bot = bots.find((b) => b.id === resolvedParams.botId);

    if (!bot) {
        redirect('/');
    }

    return <ChatInterface bot={bot} />;
}
