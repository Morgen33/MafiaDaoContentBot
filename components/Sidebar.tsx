'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bots } from '@/lib/bots';
import { iconMap } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 bg-zinc-900 border-r border-zinc-800 h-screen flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800">
                <h1 className="text-xl font-bold text-white">
                    MAFIA DAO <span className="text-red-600">SQUAD</span>
                </h1>
                <p className="text-xs text-zinc-500 mt-1">Select Your Associate</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {bots.map((bot) => {
                    const Icon = iconMap[bot.icon];
                    const isActive = pathname === `/bots/${bot.id}`;

                    return (
                        <Link
                            key={bot.id}
                            href={`/bots/${bot.id}`}
                            className={cn(
                                "flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-zinc-800 text-white"
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-zinc-800 rounded-lg"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}

                            <div className={cn(
                                "relative z-10 p-2 rounded-md transition-colors",
                                isActive ? "bg-zinc-900" : "bg-zinc-800 group-hover:bg-zinc-700"
                            )}>
                                <Icon className={cn("w-5 h-5", isActive ? bot.color : "text-zinc-400")} />
                            </div>

                            <div className="relative z-10 flex flex-col">
                                <span className="font-medium text-sm">{bot.name}</span>
                                <span className="text-[10px] text-zinc-500 truncate w-32">{bot.role}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-zinc-800">
                <div className="bg-zinc-900/50 rounded-lg p-3 border border-zinc-800">
                    <p className="text-xs text-zinc-500 text-center">
                        Crypto Twitter Unlocked<br />
                        <span className="text-zinc-600">v1.0.0</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
