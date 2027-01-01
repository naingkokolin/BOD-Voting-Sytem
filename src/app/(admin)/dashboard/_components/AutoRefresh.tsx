'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function AutoRefresh({ intervalMs = 5000 }: { intervalMs?: number }) {
	const router = useRouter();

	useEffect(() => {
		const timer = setInterval(() => {
			router.refresh();
		}, intervalMs);

		return () => clearInterval(timer);
	}, [router, intervalMs]);

	return (
		<span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
			<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
			Live Auto-Update
		</span>
	);
}
