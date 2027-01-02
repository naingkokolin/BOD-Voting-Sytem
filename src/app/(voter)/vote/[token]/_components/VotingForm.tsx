// 'use client';

// import { useState } from 'react';
// import { submitVotes } from '@/lib/actions';

// type Candidate = {
// 	id: string;
// 	name: string;
// 	position: string;
// 	bio: string | null;
// };

// export default function VotingForm({
// 	token,
// 	shareholderName,
// 	maxVotes,
// 	candidates,
// }: {
// 	token: string;
// 	shareholderName: string;
// 	maxVotes: number;
// 	candidates: Candidate[];
// }) {
// 	const [allocations, setAllocations] = useState<Record<string, number>>({});
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState('');

// 	const usedVotes = Object.values(allocations).reduce(
// 		(sum, v) => sum + (v || 0),
// 		0,
// 	);
// 	const remainingVotes = maxVotes - usedVotes;

// 	function handleVoteChange(candidateId: string, value: number) {
// 		const cleanValue = Math.max(0, value);
// 		setAllocations((prev) => ({ ...prev, [candidateId]: cleanValue }));
// 	}

// 	function giveAllVotes(candidateId: string) {
// 		setAllocations({ [candidateId]: maxVotes });
// 	}

// 	async function handleConfirm() {
// 		if (!confirm('မဲပေးပြီးပါက ပြန်လည်ပြင်ဆင်၍ မရတော့ပါ။ အတည်ပြုပါသလား?'))
// 			return;
// 		setLoading(true);
// 		setError('');
// 		const res = await submitVotes(token, allocations);
// 		if (res?.error) {
// 			setError(res.error);
// 			setLoading(false);
// 		}
// 	}

// 	return (
// 		<div className="max-w-2xl mx-auto p-4 space-y-6">
// 			<div className="bg-blue-900 text-white p-6 rounded-xl shadow">
// 				<p className="text-sm opacity-80">မင်္ဂလာပါ ရှယ်ယာရှင်</p>
// 				<h1 className="text-2xl font-bold">{shareholderName}</h1>
// 				<div className="mt-4 flex justify-between items-center bg-blue-800 p-3 rounded-lg">
// 					<span>
// 						သင်ပိုင်ဆိုင်သော မဲပေးခွင့် စုစုပေါင်း: <b>{maxVotes} မဲ</b>
// 					</span>
// 					<span
// 						className={
// 							remainingVotes < 0
// 								? 'text-red-300 font-bold'
// 								: 'text-emerald-300 font-bold'
// 						}
// 					>
// 						ကျန်ရှိမဲ: {remainingVotes} မဲ
// 					</span>
// 				</div>
// 			</div>

// 			{error && (
// 				<div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
// 					{error}
// 				</div>
// 			)}

// 			<div className="space-y-4">
// 				{candidates.map((c) => (
// 					<div
// 						key={c.id}
// 						className="bg-white border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
// 					>
// 						<div>
// 							<h3 className="font-bold text-lg text-gray-900">{c.name}</h3>
// 							<p className="text-sm text-gray-500">{c.position}</p>
// 							{c.bio && <p className="text-xs text-gray-400 mt-1">{c.bio}</p>}
// 						</div>

// 						<div className="flex items-center gap-2">
// 							<button
// 								type="button"
// 								onClick={() => giveAllVotes(c.id)}
// 								className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-2 rounded"
// 							>
// 								မဲအကုန်ပေး ({maxVotes})
// 							</button>
// 							<input
// 								type="number"
// 								min="0"
// 								max={maxVotes}
// 								value={allocations[c.id] || ''}
// 								placeholder="0"
// 								onChange={(e) =>
// 									handleVoteChange(c.id, parseInt(e.target.value, 10) || 0)
// 								}
// 								className="w-20 border rounded-lg px-3 py-2 text-center font-bold text-black"
// 							/>
// 						</div>
// 					</div>
// 				))}
// 			</div>

// 			<button
// 				onClick={handleConfirm}
// 				disabled={loading || remainingVotes !== 0}
// 				className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl shadow"
// 			>
// 				{/* {loading
// 					? 'မဲထည့်သွင်းနေပါသည်...'
// 					: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`} */}

// 				{remainingVotes !== 0
// 					? `မဲအပြည့်အဝ ထည့်ပေးပါ (ကျန်ရှိမဲ: ${remainingVotes} မဲ)`
// 					: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`}
// 			</button>
// 		</div>
// 	);
// }

// 'use client';

// import { useState } from 'react';
// import { submitVotes } from '@/lib/actions';

// type Candidate = {
// 	id: string;
// 	name: string;
// 	position: string;
// 	bio: string | null;
// };

// export default function VotingForm({
// 	token,
// 	shareholderName,
// 	maxVotes,
// 	candidates,
// }: {
// 	token: string;
// 	shareholderName: string;
// 	maxVotes: number;
// 	candidates: Candidate[];
// }) {
// 	const [allocations, setAllocations] = useState<Record<string, number>>({});
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState('');

// 	const usedVotes = Object.values(allocations).reduce(
// 		(sum, v) => sum + (v || 0),
// 		0,
// 	);
// 	const remainingVotes = maxVotes - usedVotes;

// 	// ဂဏန်းတိုက်ရိုက် ရိုက်ထည့်ခြင်း
// 	function handleVoteChange(candidateId: string, rawValue: string) {
// 		const parsed = parseInt(rawValue, 10);
// 		const cleanValue = isNaN(parsed) ? 0 : Math.max(0, parsed);
// 		setAllocations((prev) => ({ ...prev, [candidateId]: cleanValue }));
// 	}

// 	// အပေါင်း (+) ခလုတ် နှိပ်ခြင်း
// 	function handleIncrement(candidateId: string) {
// 		if (remainingVotes <= 0) return; // ကျန်ရှိမဲ မရှိတော့ရင် ထပ်တိုးလို့မရပါ
// 		setAllocations((prev) => ({
// 			...prev,
// 			[candidateId]: (prev[candidateId] || 0) + 1,
// 		}));
// 	}

// 	// အနုတ် (-) ခလုတ် နှိပ်ခြင်း
// 	function handleDecrement(candidateId: string) {
// 		const current = allocations[candidateId] || 0;
// 		if (current <= 0) return;
// 		setAllocations((prev) => ({
// 			...prev,
// 			[candidateId]: current - 1,
// 		}));
// 	}

// 	// မဲအကုန်လုံး တစ်ယောက်တည်းကို ပုံပေးခြင်း
// 	function giveAllVotes(candidateId: string) {
// 		setAllocations({ [candidateId]: maxVotes });
// 	}

// 	async function handleConfirm() {
// 		if (!confirm('မဲပေးပြီးပါက ပြန်လည်ပြင်ဆင်၍ မရတော့ပါ။ အတည်ပြုပါသလား?'))
// 			return;
// 		setLoading(true);
// 		setError('');
// 		const res = await submitVotes(token, allocations);
// 		if (res?.error) {
// 			setError(res.error);
// 			setLoading(false);
// 		}
// 	}

// 	return (
// 		<div className="max-w-2xl mx-auto p-4 space-y-5">
// 			{/* အပေါ်ပိုင်း ရှယ်ယာရှင် အချက်အလက် */}
// 			<div className="bg-blue-900 text-white p-5 rounded-2xl shadow sticky top-2 z-10">
// 				<p className="text-xs opacity-80">မင်္ဂလာပါ ရှယ်ယာရှင်</p>
// 				<h1 className="text-xl font-bold">{shareholderName}</h1>
// 				<div className="mt-3 flex justify-between items-center bg-blue-800/80 px-3 py-2.5 rounded-xl text-sm">
// 					<span>
// 						စုစုပေါင်းမဲ: <b>{maxVotes}</b>
// 					</span>
// 					<span
// 						className={
// 							remainingVotes < 0
// 								? 'text-red-300 font-bold'
// 								: 'text-emerald-300 font-bold'
// 						}
// 					>
// 						ကျန်ရှိမဲ: {remainingVotes} မဲ
// 					</span>
// 				</div>
// 			</div>

// 			{error && (
// 				<div className="bg-red-100 text-red-700 p-3 rounded-xl text-sm font-medium border border-red-200">
// 					{error}
// 				</div>
// 			)}

// 			{/* BOD လောင်းများ စာရင်း */}
// 			<div className="space-y-3">
// 				{candidates.map((c) => {
// 					const currentVote = allocations[c.id] || 0;
// 					return (
// 						<div
// 							key={c.id}
// 							className="bg-white border p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
// 						>
// 							<div>
// 								<h3 className="font-bold text-lg text-gray-900">{c.name}</h3>
// 								<p className="text-sm text-gray-500">{c.position}</p>
// 								{c.bio && <p className="text-xs text-gray-400 mt-1">{c.bio}</p>}
// 							</div>

// 							{/* ဖုန်းဖြင့် နှိပ်ရလွယ်ကူသော - [ဂဏန်း] + နှင့် မဲအကုန်ပေး ခလုတ်များ */}
// 							<div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0">
// 								<button
// 									type="button"
// 									onClick={() => giveAllVotes(c.id)}
// 									className="text-xs bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-semibold px-3 py-2.5 rounded-xl transition-colors"
// 								>
// 									အကုန်ပေး ({maxVotes})
// 								</button>

// 								<div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50">
// 									<button
// 										type="button"
// 										onClick={() => handleDecrement(c.id)}
// 										disabled={currentVote <= 0}
// 										aria-label="မဲလျှော့ရန်"
// 										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-gray-700 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-30 select-none"
// 									>
// 										−
// 									</button>

// 									<input
// 										type="number"
// 										inputMode="numeric"
// 										min="0"
// 										max={maxVotes}
// 										value={currentVote === 0 ? '' : currentVote}
// 										placeholder="0"
// 										onChange={(e) => handleVoteChange(c.id, e.target.value)}
// 										className="w-14 h-11 bg-white text-center font-bold text-lg text-gray-900 border-x border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
// 									/>

// 									<button
// 										type="button"
// 										onClick={() => handleIncrement(c.id)}
// 										disabled={remainingVotes <= 0}
// 										aria-label="မဲတိုးရန်"
// 										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-blue-600 hover:bg-blue-50 active:bg-blue-100 disabled:opacity-30 select-none"
// 									>
// 										+
// 									</button>
// 								</div>
// 							</div>
// 						</div>
// 					);
// 				})}
// 			</div>

// 			{/* အတည်ပြု ခလုတ် */}
// 			<button
// 				onClick={handleConfirm}
// 				disabled={loading || usedVotes === 0 || remainingVotes < 0}
// 				className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:bg-gray-400 text-white font-bold py-3.5 rounded-2xl shadow-md text-base transition-colors"
// 			>
// 				{loading
// 					? 'မဲထည့်သွင်းနေပါသည်...'
// 					: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`}
// 			</button>
// 		</div>
// 	);
// }

// 'use client';

// import { useState } from 'react';
// import { submitVotes } from '@/lib/actions';

// type Candidate = {
// 	id: string;
// 	name: string;
// 	position: string;
// 	bio: string | null;
// };

// export default function VotingForm({
// 	token,
// 	shareholderName,
// 	maxVotes,
// 	candidates,
// }: {
// 	token: string;
// 	shareholderName: string;
// 	maxVotes: number;
// 	candidates: Candidate[];
// }) {
// 	const [allocations, setAllocations] = useState<Record<string, number>>({});
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState('');

// 	const usedVotes = Object.values(allocations).reduce(
// 		(sum, v) => sum + (v || 0),
// 		0,
// 	);
// 	const remainingVotes = maxVotes - usedVotes;

// 	// ဂဏန်းတိုက်ရိုက် ရိုက်ထည့်ခြင်း (အနုတ်လက္ခဏာနှင့် စာသားများကို ဖယ်ရှားမည်)
// 	function handleVoteChange(candidateId: string, rawValue: string) {
// 		const digitsOnly = rawValue.replace(/[^0-9]/g, '');
// 		const parsed = parseInt(digitsOnly, 10);
// 		const cleanValue = isNaN(parsed) ? 0 : Math.max(0, parsed);
// 		setAllocations((prev) => ({ ...prev, [candidateId]: cleanValue }));
// 	}

// 	// အပေါင်း (+) ခလုတ် နှိပ်ခြင်း
// 	function handleIncrement(candidateId: string) {
// 		if (remainingVotes <= 0) return;
// 		setAllocations((prev) => ({
// 			...prev,
// 			[candidateId]: (prev[candidateId] || 0) + 1,
// 		}));
// 	}

// 	// အနုတ် (-) ခလုတ် နှိပ်ခြင်း
// 	function handleDecrement(candidateId: string) {
// 		const current = allocations[candidateId] || 0;
// 		if (current <= 0) return;
// 		setAllocations((prev) => ({
// 			...prev,
// 			[candidateId]: current - 1,
// 		}));
// 	}

// 	// မဲအကုန်လုံး တစ်ယောက်တည်းကို ပုံပေးခြင်း
// 	function giveAllVotes(candidateId: string) {
// 		setAllocations({ [candidateId]: maxVotes });
// 	}

// 	async function handleConfirm() {
// 		if (remainingVotes !== 0) return;
// 		if (!confirm('မဲပေးပြီးပါက ပြန်လည်ပြင်ဆင်၍ မရတော့ပါ။ အတည်ပြုပါသလား?'))
// 			return;

// 		setLoading(true);
// 		setError('');
// 		const res = await submitVotes(token, allocations);
// 		if (res?.error) {
// 			setError(res.error);
// 			setLoading(false);
// 		}
// 	}

// 	return (
// 		<div className="max-w-2xl mx-auto p-4 space-y-5">
// 			{/* အပေါ်ပိုင်း ရှယ်ယာရှင် အချက်အလက် */}
// 			<div className="bg-blue-900 text-white p-5 rounded-2xl shadow sticky top-2 z-10">
// 				<p className="text-xs opacity-80">မင်္ဂလာပါ ရှယ်ယာရှင်</p>
// 				<h1 className="text-xl font-bold">{shareholderName}</h1>
// 				<div className="mt-3 flex justify-between items-center bg-blue-800/80 px-3 py-2.5 rounded-xl text-sm">
// 					<span>
// 						စုစုပေါင်းမဲ: <b>{maxVotes}</b>
// 					</span>
// 					<span
// 						className={
// 							remainingVotes < 0
// 								? 'text-red-300 font-bold'
// 								: remainingVotes === 0
// 									? 'text-emerald-300 font-bold'
// 									: 'text-amber-300 font-bold'
// 						}
// 					>
// 						{remainingVotes < 0
// 							? `မဲပိုနေပါသည်: ${Math.abs(remainingVotes)} မဲ`
// 							: `ကျန်ရှိမဲ: ${remainingVotes} မဲ`}
// 					</span>
// 				</div>
// 			</div>

// 			{error && (
// 				<div className="bg-red-100 text-red-700 p-3 rounded-xl text-sm font-medium border border-red-200">
// 					{error}
// 				</div>
// 			)}

// 			{/* BOD လောင်းများ စာရင်း */}
// 			<div className="space-y-3">
// 				{candidates.map((c) => {
// 					const currentVote = allocations[c.id] || 0;
// 					return (
// 						<div
// 							key={c.id}
// 							className="bg-white border p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
// 						>
// 							<div>
// 								<h3 className="font-bold text-lg text-gray-900">{c.name}</h3>
// 								<p className="text-sm text-gray-500">{c.position}</p>
// 								{c.bio && <p className="text-xs text-gray-400 mt-1">{c.bio}</p>}
// 							</div>

// 							<div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0">
// 								<button
// 									type="button"
// 									onClick={() => giveAllVotes(c.id)}
// 									className="text-xs bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-semibold px-3 py-2.5 rounded-xl transition-colors"
// 								>
// 									အကုန်ပေး ({maxVotes})
// 								</button>

// 								<div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50">
// 									<button
// 										type="button"
// 										onClick={() => handleDecrement(c.id)}
// 										disabled={currentVote <= 0}
// 										aria-label="မဲလျှော့ရန်"
// 										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-gray-700 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-30 select-none"
// 									>
// 										−
// 									</button>

// 									<input
// 										type="text"
// 										inputMode="numeric"
// 										pattern="[0-9]*"
// 										value={currentVote === 0 ? '' : currentVote}
// 										placeholder="0"
// 										onKeyDown={(e) => {
// 											if (['-', '+', 'e', 'E', '.'].includes(e.key)) {
// 												e.preventDefault();
// 											}
// 										}}
// 										onChange={(e) => handleVoteChange(c.id, e.target.value)}
// 										className="w-14 h-11 bg-white text-center font-bold text-lg text-gray-900 border-x border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
// 									/>

// 									<button
// 										type="button"
// 										onClick={() => handleIncrement(c.id)}
// 										disabled={remainingVotes <= 0}
// 										aria-label="မဲတိုးရန်"
// 										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-blue-600 hover:bg-blue-50 active:bg-blue-100 disabled:opacity-30 select-none"
// 									>
// 										+
// 									</button>
// 								</div>
// 							</div>
// 						</div>
// 					);
// 				})}
// 			</div>

// 			{/* မဲအပြည့်ထည့်မှသာ နှိပ်လို့ရမည့် အတည်ပြုခလုတ် */}
// 			<button
// 				onClick={handleConfirm}
// 				disabled={loading || remainingVotes !== 0}
// 				className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-2xl shadow-md text-base transition-colors"
// 			>
// 				{loading
// 					? 'မဲထည့်သွင်းနေပါသည်...'
// 					: remainingVotes > 0
// 						? `မဲအပြည့် ထည့်ပေးပါ (နောက်ထပ် ${remainingVotes} မဲ လိုပါသေးသည်)`
// 						: remainingVotes < 0
// 							? `သတ်မှတ်မဲထက် ${Math.abs(remainingVotes)} မဲ ပိုနေပါသည်`
// 							: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`}
// 			</button>
// 		</div>
// 	);
// }

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { submitVotes, getElectionStatus } from '@/lib/actions';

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
	stopMode,
	endTime,
}: {
	token: string;
	shareholderName: string;
	maxVotes: number;
	candidates: Candidate[];
	stopMode: 'manual' | 'timer';
	endTime: string | null;
}) {
	const router = useRouter();
	const [allocations, setAllocations] = useState<Record<string, number>>({});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [timeLeft, setTimeLeft] = useState<string>('');
	const [isTimeUp, setIsTimeUp] = useState(false);

	const usedVotes = Object.values(allocations).reduce(
		(sum, v) => sum + (v || 0),
		0,
	);
	const remainingVotes = maxVotes - usedVotes;

	// Timer mode ဖြစ်ပါက မဲပေးသူဘက်တွင် Live Countdown ပြသခြင်း
	// useEffect(() => {
	// 	if (stopMode !== 'timer' || !endTime) return;

	// 	const updateTimer = () => {
	// 		const diff = new Date(endTime).getTime() - Date.now();
	// 		if (diff <= 0) {
	// 			setTimeLeft('00:00');
	// 			setIsTimeUp(true);
	// 			router.refresh(); // အချိန်စေ့တာနဲ့ မဲပေးချိန် ပြီးဆုံးကြောင်း စာမျက်နှာသို့ အလိုအလျောက် ပြောင်းမည်
	// 			return;
	// 		}

	// 		const mins = Math.floor(diff / 60000);
	// 		const secs = Math.floor((diff % 60000) / 1000);
	// 		setTimeLeft(
	// 			`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
	// 		);
	// 	};

	// 	updateTimer();
	// 	const interval = setInterval(updateTimer, 1000);
	// 	return () => clearInterval(interval);
	// }, [stopMode, endTime, router]);

	useEffect(() => {
		if (stopMode !== 'timer' || !endTime) return;

		const updateTimer = () => {
			const diff = new Date(endTime).getTime() - Date.now();
			if (diff <= 0) {
				setTimeLeft('00:00');
				setIsTimeUp(true);
				router.refresh();
				return;
			}

			const mins = Math.floor(diff / 60000);
			const secs = Math.floor((diff % 60000) / 1000);
			setTimeLeft(
				`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
			);
		};

		updateTimer();
		const interval = setInterval(updateTimer, 1000);
		return () => clearInterval(interval);
	}, [stopMode, endTime, router]);

	// ၂။ Admin မှ Manual Stop နှိပ်လိုက်ခြင်း ရှိ/မရှိ ၄ စက္ကန့်တစ်ခါ နောက်ကွယ်မှ စစ်ဆေးခြင်း
	useEffect(() => {
		const checkStatusInterval = setInterval(async () => {
			const currentElection = await getElectionStatus();
			if (currentElection.status === 'stopped') {
				setIsTimeUp(true);
				router.refresh(); // ချက်ချင်း "မဲပေးချိန် ပြီးဆုံးသွားပါပြီ" စာမျက်နှာသို့ ပြောင်းမည်
			}
		}, 4000);

		return () => clearInterval(checkStatusInterval);
	}, [router]);

	function handleVoteChange(candidateId: string, rawValue: string) {
		const digitsOnly = rawValue.replace(/[^0-9]/g, '');
		const parsed = parseInt(digitsOnly, 10);
		const cleanValue = isNaN(parsed) ? 0 : Math.max(0, parsed);
		setAllocations((prev) => ({ ...prev, [candidateId]: cleanValue }));
	}

	function handleIncrement(candidateId: string) {
		if (remainingVotes <= 0) return;
		setAllocations((prev) => ({
			...prev,
			[candidateId]: (prev[candidateId] || 0) + 1,
		}));
	}

	function handleDecrement(candidateId: string) {
		const current = allocations[candidateId] || 0;
		if (current <= 0) return;
		setAllocations((prev) => ({
			...prev,
			[candidateId]: current - 1,
		}));
	}

	function giveAllVotes(candidateId: string) {
		setAllocations({ [candidateId]: maxVotes });
	}

	async function handleConfirm() {
		if (remainingVotes !== 0 || isTimeUp) return;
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
		<div className="max-w-2xl mx-auto p-4 space-y-5">
			{/* အပေါ်ပိုင်း ရှယ်ယာရှင် အချက်အလက်နှင့် Countdown */}
			<div className="bg-blue-900 text-white p-5 rounded-2xl shadow sticky top-2 z-10">
				<div className="flex justify-between items-start gap-2">
					<div>
						<p className="text-xs opacity-80">မင်္ဂလာပါ ရှယ်ယာရှင်</p>
						<h1 className="text-xl font-bold">{shareholderName}</h1>
					</div>

					{stopMode === 'timer' && timeLeft && (
						<div className="bg-red-600/90 px-3 py-1.5 rounded-xl text-right">
							<p className="text-[10px] uppercase tracking-wider opacity-90">
								ကျန်ရှိချိန်
							</p>
							<p className="text-base font-mono font-bold leading-tight">
								{timeLeft}
							</p>
						</div>
					)}
				</div>

				<div className="mt-3 flex justify-between items-center bg-blue-800/80 px-3 py-2.5 rounded-xl text-sm">
					<span>
						စုစုပေါင်းမဲ: <b>{maxVotes}</b>
					</span>
					<span
						className={
							remainingVotes < 0
								? 'text-red-300 font-bold'
								: remainingVotes === 0
									? 'text-emerald-300 font-bold'
									: 'text-amber-300 font-bold'
						}
					>
						{remainingVotes < 0
							? `မဲပိုနေပါသည်: ${Math.abs(remainingVotes)} မဲ`
							: `ကျန်ရှိမဲ: ${remainingVotes} မဲ`}
					</span>
				</div>
			</div>

			{error && (
				<div className="bg-red-100 text-red-700 p-3 rounded-xl text-sm font-medium border border-red-200">
					{error}
				</div>
			)}

			{/* BOD လောင်းများ စာရင်း */}
			<div className="space-y-3">
				{candidates.map((c) => {
					const currentVote = allocations[c.id] || 0;
					return (
						<div
							key={c.id}
							className="bg-white border p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
						>
							<div>
								<h3 className="font-bold text-lg text-gray-900">{c.name}</h3>
								<p className="text-sm text-gray-500">{c.position}</p>
								{c.bio && <p className="text-xs text-gray-400 mt-1">{c.bio}</p>}
							</div>

							<div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0">
								<button
									type="button"
									onClick={() => giveAllVotes(c.id)}
									disabled={isTimeUp}
									className="text-xs bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-semibold px-3 py-2.5 rounded-xl transition-colors disabled:opacity-40"
								>
									အကုန်ပေး ({maxVotes})
								</button>

								<div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50">
									<button
										type="button"
										onClick={() => handleDecrement(c.id)}
										disabled={currentVote <= 0 || isTimeUp}
										aria-label="မဲလျှော့ရန်"
										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-gray-700 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-30 select-none"
									>
										−
									</button>

									<input
										type="text"
										inputMode="numeric"
										pattern="[0-9]*"
										disabled={isTimeUp}
										value={currentVote === 0 ? '' : currentVote}
										placeholder="0"
										onKeyDown={(e) => {
											if (['-', '+', 'e', 'E', '.'].includes(e.key)) {
												e.preventDefault();
											}
										}}
										onChange={(e) => handleVoteChange(c.id, e.target.value)}
										className="w-14 h-11 bg-white text-center font-bold text-lg text-gray-900 border-x border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
									/>

									<button
										type="button"
										onClick={() => handleIncrement(c.id)}
										disabled={remainingVotes <= 0 || isTimeUp}
										aria-label="မဲတိုးရန်"
										className="w-11 h-11 flex items-center justify-center text-xl font-bold text-blue-600 hover:bg-blue-50 active:bg-blue-100 disabled:opacity-30 select-none"
									>
										+
									</button>
								</div>
							</div>
						</div>
					);
				})}
			</div>

			{/* မဲအပြည့်ထည့်မှသာ နှိပ်လို့ရမည့် အတည်ပြုခလုတ် */}
			<button
				onClick={handleConfirm}
				disabled={loading || remainingVotes !== 0 || isTimeUp}
				className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-2xl shadow-md text-base transition-colors"
			>
				{isTimeUp
					? 'မဲပေးချိန် ပြည့်သွားပါပြီ'
					: loading
						? 'မဲထည့်သွင်းနေပါသည်...'
						: remainingVotes > 0
							? `မဲအပြည့် ထည့်ပေးပါ (နောက်ထပ် ${remainingVotes} မဲ လိုပါသေးသည်)`
							: remainingVotes < 0
								? `သတ်မှတ်မဲထက် ${Math.abs(remainingVotes)} မဲ ပိုနေပါသည်`
								: `မဲပေးမှု အတည်ပြုမည် (${usedVotes} / ${maxVotes} မဲ)`}
			</button>
		</div>
	);
}
