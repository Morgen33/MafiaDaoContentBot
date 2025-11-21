import { bots, BotId } from '@/lib/bots';
import { ChatInterface } from '@/components/ChatInterface';
import { redirect } from 'next/navigation';

interface BotPageProps {
    params: {
        botId: string;
    };
}

// Generate static params for all bots
export function generateStaticParams() {
    return bots.map((bot) => ({
        botId: bot.id,
    }));
}

export default function BotPage({ params }: BotPageProps) {
    const bot = bots.find((b) => b.id === params.botId);

    if (!bot) {
        redirect('/');
    }

    return <ChatInterface bot={bot} />;
}
