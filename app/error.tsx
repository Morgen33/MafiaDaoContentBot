'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-8">
            <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center space-y-4">
                <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
                <p className="text-zinc-400">
                    The Family encountered an issue. This might be caused by a browser extension.
                </p>
                <button
                    onClick={reset}
                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
}
