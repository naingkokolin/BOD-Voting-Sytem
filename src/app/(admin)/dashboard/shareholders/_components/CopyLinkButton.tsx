'use client';

import { useState } from 'react';

export function CopyLinkButton({ token }: { token: string }) {
	const [copied, setCopied] = useState(false);

	async function handleCopy() {
		// လက်ရှိ Website ရဲ့ Domain URL (ဥပမာ - http://localhost:3000 သို့မဟုတ် https://vercel.app) ကို အလိုအလျောက် ယူမည်
		const fullUrl = `${window.location.origin}/vote/${token}`;

		await navigator.clipboard.writeText(fullUrl);
		setCopied(true);

		// ၂ စက္ကန့်ကြာရင် မူလခလုတ်စာသား ပြန်ပြောင်းမည်
		setTimeout(() => {
			setCopied(false);
		}, 2000);
	}

	return (
		<div className="flex items-center gap-2">
			<code className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-600">
				/vote/{token.slice(0, 8)}...
			</code>
			<button
				type="button"
				onClick={handleCopy}
				className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
					copied
						? 'bg-emerald-600 text-white'
						: 'bg-blue-600 hover:bg-blue-700 text-white'
				}`}
			>
				{copied ? '✓ Copied!' : 'Copy Link'}
			</button>
		</div>
	);
}
