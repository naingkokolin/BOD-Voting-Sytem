'use client';

import { useState } from 'react';
import { submitVotes } from '@/lib/actions';

type Candidate = {
	id: string;
	name: string;
	position: string;
	bio: string | null;
};

export default function VotingForm({
	token,
	shareholderName,
	maxVotes,
	candidates,
}: {
	token: string;
	shareholderName: string;
	maxVotes: number;
	candidates: Candidate[];
}) {
	const [allocations, setAllocations] = useState<Record<string, number>>({});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const usedVotes = Object.values(allocations).reduce(
		(sum, v) => sum + (v || 0),
		0,
	);
	const remainingVotes = maxVotes - usedVotes;

	function handleVoteChange(candidateId: string, value: number) {
		const cleanValue = Math.max(0, value);
		setAllocations((prev) => ({ ...prev, [candidateId]: cleanValue }));
	}

	// မဲအကုန်လုံး တစ်ယောက်တည်းကို ပုံပေးချင်ရင် နှိပ်ရန် ခလုတ်
	function giveAllVotes(candidateId: string) {
		setAllocations({ [candidateId]: maxVotes });
	}

	async function handleConfirm() {
		if (!confirm('မဲပေးပြီးပါက ပြန်လည်ပြင်ဆင်၍ မရတော့ပါ။ အတည်ပြုပါသလား?'))
			return;
		setLoading(true);
		setError('');
		const res = await submitVotes(token, allocations);
		if (res?.error) {
			setError(res.error);
			setLoading(false);
		}
	}

	return (
		<div className="max-w-2xl mx-auto p-4 space-y-6">
			<div className="bg-blue-900 text-white p-6 rounded-xl shadow">
				<p className="text-sm opacity-80">မင်္ဂလာပါ ရှယ်ယာရှင်</p>
				<h1 className="text-2xl font-bold">{shareholderName}</h1>
				<div className="mt-4 flex justify-between items-center bg-blue-800 p-3 rounded-lg">
					<span>
						သင်ပိုင်ဆိုင်သော မဲပေးခွင့် စုစုပေါင်း: <b>{maxVotes} မဲ</b>
					</span>
					<span
						className={
							remainingVotes < 0
								? 'text-red-300 font-bold'
								: 'text-emerald-300 font-bold'
						}
					>
						ကျန်ရှိမဲ: {remainingVotes} မဲ
					</span>
				</div>
			</div>

			{error && (
				<div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
					{error}
				</div>
			)}

			<div className="space-y-4">
				{candidates.map((c) => (
					<div
						key={c.id}
						className="bg-white border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
					>
						<div>
							<h3 className="font-bold text-lg text-gray-900">{c.name}</h3>
							<p className="text-sm text-gray-500">{c.position}</p>
							{c.bio && <p className="text-xs text-gray-400 mt-1">{c.bio}</p>}
						</div>

						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => giveAllVotes(c.id)}
								className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-2 rounded"
							>
								မဲအကုန်ပေး ({maxVotes})
							</button>
							<input
								type="number"
								min="0"
								max={maxVotes}
								value={allocations[c.id] || ''}
								placeholder="0"
								onChange={(e) =>
									handleVoteChange(c.id, parseInt(e.target.value, 10) || 0)
								}
								className="w-20 border rounded-lg px-3 py-2 text-center font-bold text-black"
							/>
						</div>
					</div>
				))}
			</div>

			<button
				onClick={handleConfirm}
				disabled={loading || remainingVotes !== 0}
				className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl shadow"
			>
				{/* {loading
					? 'မဲထည့်သွင်းနေပါသည်...'
					: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`} */}

				{remainingVotes !== 0
					? `မဲအပြည့်အဝ ထည့်ပေးပါ (ကျန်ရှိမဲ: ${remainingVotes} မဲ)`
					: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`}
			</button>
		</div>
	);
}
