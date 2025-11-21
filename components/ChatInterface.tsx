'use client';

import { useState, useRef, useEffect } from 'react';
import { BotPersona } from '@/lib/bots';
import { Send, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { iconMap } from '@/lib/icons';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

interface ChatInterfaceProps {
    bot: BotPersona;
}

export function ChatInterface({ bot }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const Icon = iconMap[bot.icon];

    // Reset chat when bot changes
    useEffect(() => {
        setMessages([
            {
                id: 'welcome',
                role: 'assistant',
                content: bot.welcomeMessage,
                timestamp: Date.now(),
            },
        ]);
    }, [bot.id]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        // Simulate API call
        try {
            // In a real app, this would call /api/chat
            await new Promise(resolve => setTimeout(resolve, 1000));

            const response: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `[${bot.name} Simulation]: I see you're asking about "${userMessage.content}". As the ${bot.role} expert, here is my advice based on the "Crypto Twitter Unlocked" course...`,
                timestamp: Date.now(),
            };

            setMessages((prev) => [...prev, response]);
        } catch (error) {
            console.error('Failed to send message', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-zinc-950">
            {/* Header */}
            <div className="border-b border-zinc-800 p-6 flex items-center gap-4 bg-zinc-900/50 backdrop-blur-sm">
                <div className={cn("p-3 rounded-xl bg-zinc-900 border border-zinc-800", bot.color)}>
                    <bot.icon className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        {bot.name}
                        <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] text-zinc-400 font-normal uppercase tracking-wider">
                            AI Agent
                        </span>
                    </h2>
                    <p className="text-sm text-zinc-400">{bot.description}</p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <AnimatePresence initial={false}>
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn(
                                "flex gap-4 max-w-3xl mx-auto",
                                message.role === 'user' ? "flex-row-reverse" : "flex-row"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                message.role === 'user' ? "bg-zinc-800" : "bg-zinc-900 border border-zinc-800"
                            )}>
                                {message.role === 'user' ? (
                                    <User className="w-4 h-4 text-zinc-400" />
                                ) : (
                                    <bot.icon className={cn("w-4 h-4", bot.color)} />
                                )}
                            </div>

                            <div className={cn(
                                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                                message.role === 'user'
                                    ? "bg-blue-600 text-white rounded-tr-none"
                                    : "bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-tl-none"
                            )}>
                                {message.content}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-4 max-w-3xl mx-auto"
                    >
                        <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <bot.icon className={cn("w-4 h-4 animate-pulse", bot.color)} />
                        </div>
                        <div className="bg-zinc-900 border border-zinc-800 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                            <Loader2 className="w-4 h-4 text-zinc-500 animate-spin" />
                            <span className="text-xs text-zinc-500">Thinking...</span>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 border-t border-zinc-800 bg-zinc-900/30">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Ask ${bot.name} about ${bot.role.toLowerCase()}...`}
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl pl-4 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-zinc-600"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-lg flex items-center justify-center transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
                <p className="text-center text-[10px] text-zinc-600 mt-3">
                    {bot.name} can make mistakes. Verify important info.
                </p>
            </div>
        </div>
    );
}
