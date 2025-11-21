'use client';

import Link from 'next/link';
import { bots } from '@/lib/bots';
import { iconMap } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 p-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-white tracking-tight"
          >
            MAFIA DAO <span className="text-red-600">BOT SQUAD</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto"
          >
            Select your specialized AI assistant. Access the knowledge of the Family.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bots.map((bot, index) => {
            const Icon = iconMap[bot.icon];
            const isDon = bot.id === 'thedon';

            return (
              <motion.div
                key={bot.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className={cn(
                  "group relative p-6 rounded-2xl border transition-all duration-300",
                  isDon
                    ? "bg-gradient-to-b from-red-950/20 to-zinc-900/50 border-red-900/30 hover:border-red-700/50 col-span-1 md:col-span-2 lg:col-span-3 lg:w-2/3 lg:mx-auto"
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "p-3 rounded-xl border",
                    isDon
                      ? "bg-red-950/30 border-red-900/30 text-red-500"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 group-hover:text-white transition-colors"
                  )}>
                    <Icon className={cn("w-8 h-8", isDon ? "text-red-500" : bot.color)} />
                  </div>
                  {isDon && (
                    <span className="px-3 py-1 rounded-full bg-red-950/50 border border-red-900/50 text-red-400 text-xs font-medium uppercase tracking-wider">
                      The Godfather
                    </span>
                  )}
                </div>

                <h3 className={cn(
                  "text-2xl font-bold mb-2",
                  isDon ? "text-white" : "text-zinc-200 group-hover:text-white"
                )}>
                  {bot.name}
                </h3>

                <p className="text-sm font-medium text-zinc-500 mb-2 uppercase tracking-wider">
                  {bot.role}
                </p>

                <p className="text-zinc-400 mb-6 leading-relaxed">
                  {bot.description}
                </p>

                <Link
                  href={`/bots/${bot.id}`}
                  className={cn(
                    "inline-flex items-center gap-2 text-sm font-medium transition-colors",
                    isDon ? "text-red-400 hover:text-red-300" : "text-zinc-500 group-hover:text-white"
                  )}
                >
                  Enter Chat <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
