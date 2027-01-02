'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { startVoting, stopVoting, resetVotingStatus } from '@/lib/actions';

type ElectionSettings = {
	status: 'not_started' | 'active' | 'stopped';
	stop_mode: 'manual' | 'timer';
	end_time: string | null;
};

export function VotingControl({ settings }: { settings: ElectionSettings }) {
	const router = useRouter();
	const [selectedMode, setSelectedMode] = useState<'manual' | 'timer'>(
		'manual',
	);
	const [minutes, setMinutes] = useState<number>(30);
	const [loading, setLoading] = useState(false);
	const [timeLeft, setTimeLeft] = useState<string>('');

	// Timer ဖြစ်ပါက Live Countdown ရေတွက်ခြင်း
	useEffect(() => {
		if (
			settings.status !== 'active' ||
			settings.stop_mode !== 'timer' ||
			!settings.end_time
		) {
			setTimeLeft('');
			return;
		}

		const updateTimer = () => {
			const diff = new Date(settings.end_time!).getTime() - Date.now();
			if (diff <= 0) {
				setTimeLeft('00:00');
				router.refresh(); // အချိန်စေ့တာနဲ့ Server မှ Stopped အခြေအနေ ပြန်ယူမည်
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
	}, [settings, router]);

	async function handleStart() {
		setLoading(true);
		await startVoting(selectedMode, minutes);
		setLoading(false);
		router.refresh();
	}

	async function handleReset() {
		setLoading(true);
		await resetVotingStatus();
		setLoading(false);
		router.refresh();
	}

	async function handleStop() {
		if (!confirm('မဲပေးခြင်းကို ယခုချက်ချင်း ပိတ်သိမ်းမှာ သေချာပါသလား?'))
			return;
		setLoading(true);
		await stopVoting();
		setLoading(false);
		router.refresh();
	}

	return (
		<div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
			<div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
				<h2 className="text-lg font-bold text-gray-900">
					မဲပေးခြင်း ထိန်းချုပ်မှု (Voting Control)
				</h2>

				{/* လက်ရှိ Status Badge */}
				{settings.status === 'not_started' && (
					<span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold">
						● မစတင်ရသေးပါ (Waiting to Start)
					</span>
				)}
				{settings.status === 'active' && (
					<span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
						● မဲပေးခြင်း ဖွင့်ထားပါသည် (Voting Live)
					</span>
				)}
				{settings.status === 'stopped' && (
					<span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold">
						● မဲပေးခြင်း ပိတ်သိမ်းပြီး (Voting Closed)
					</span>
				)}
			</div>

			{/* ၁။ မစတင်ရသေးခင် (သို့မဟုတ်) ပြန်ဖွင့်ချင်သည့် အခြေအနေ */}
			{settings.status !== 'active' && (
				<div className="space-y-4">
					<p className="text-sm text-gray-600">
						မဲပေးခြင်း မစတင်မီ ပိတ်သိမ်းမည့် ပုံစံ (Option) ကို ရွေးချယ်ပါ-
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
						{/* Option 1: Manual Stop */}
						<label
							className={`border-2 p-4 rounded-xl cursor-pointer transition-all ${
								selectedMode === 'manual'
									? 'border-blue-600 bg-blue-50/50'
									: 'border-gray-200'
							}`}
						>
							<div className="flex items-center gap-2">
								<input
									type="radio"
									name="stopMode"
									checked={selectedMode === 'manual'}
									onChange={() => setSelectedMode('manual')}
								/>
								<span className="font-bold text-gray-900">
									Option 1: Manual Stop
								</span>
							</div>
							<p className="text-xs text-gray-500 mt-1 ml-5">
								Admin ကိုယ်တိုင် Stop ခလုတ် မနှိပ်မချင်း မဲပေးခွင့် ဖွင့်ထားမည်။
							</p>
						</label>

						{/* Option 2: Timer Auto-Stop */}
						<label
							className={`border-2 p-4 rounded-xl cursor-pointer transition-all ${
								selectedMode === 'timer'
									? 'border-blue-600 bg-blue-50/50'
									: 'border-gray-200'
							}`}
						>
							<div className="flex items-center gap-2">
								<input
									type="radio"
									name="stopMode"
									checked={selectedMode === 'timer'}
									onChange={() => setSelectedMode('timer')}
								/>
								<span className="font-bold text-gray-900">
									Option 2: Timer (Auto-Stop)
								</span>
							</div>
							<p className="text-xs text-gray-500 mt-1 ml-5">
								သတ်မှတ်မိနစ် ပြည့်သည်နှင့် အလိုအလျောက် ပိတ်သိမ်းသွားမည်။
							</p>

							{selectedMode === 'timer' && (
								<div className="mt-3 ml-5 flex items-center gap-2">
									<input
										type="number"
										min="1"
										max="1440"
										value={minutes}
										onChange={(e) =>
											setMinutes(parseInt(e.target.value, 10) || 1)
										}
										className="w-24 border rounded-lg px-2.5 py-1.5 text-sm font-bold text-black bg-white"
									/>
									<span className="text-sm font-medium text-gray-700">
										မိနစ် ကြာမြင့်မည်
									</span>
								</div>
							)}
						</label>
					</div>

					{/* <button
						onClick={handleStart}
						disabled={loading}
						className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors"
					>
						{loading
							? 'စတင်နေပါသည်...'
							: settings.status === 'stopped'
								? '▶ မဲပေးခြင်း ပြန်လည်ဖွင့်လှစ်မည်'
								: '▶ Start Voting (မဲပေးခြင်း စတင်မည်)'}
					</button> */}

					<div className="flex flex-wrap items-center gap-3">
						<button
							onClick={handleStart}
							disabled={loading}
							className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors"
						>
							{loading
								? 'စတင်နေပါသည်...'
								: settings.status === 'stopped'
									? '▶ မဲပေးခြင်း ပြန်လည်ဖွင့်လှစ်မည်'
									: '▶ Start Voting (မဲပေးခြင်း စတင်မည်)'}
						</button>

						{settings.status === 'stopped' && (
							<button
								type="button"
								onClick={handleReset}
								disabled={loading}
								className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl shadow-sm transition-colors"
							>
								↺ မစတင်ရသေး အခြေအနေသို့ ပြန်ထားမည်
							</button>
						)}
					</div>
				</div>
			)}

			{/* ၂။ လက်ရှိ မဲပေးနေစဉ် (Active) အခြေအနေ */}
			{settings.status === 'active' && (
				<div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
					<div>
						{settings.stop_mode === 'timer' ? (
							<div>
								<p className="text-xs text-emerald-700 font-medium">
									အလိုအလျောက် ပိတ်သိမ်းရန် ကျန်ရှိချိန် (Countdown)
								</p>
								<p className="text-3xl font-mono font-bold text-emerald-900 mt-0.5">
									{timeLeft || 'Calculating...'}
								</p>
							</div>
						) : (
							<div>
								<p className="font-bold text-emerald-900">
									Manual Mode ဖြင့် ဖွင့်လှစ်ထားပါသည်
								</p>
								<p className="text-xs text-emerald-700">
									Admin မှ Stop မနှိပ်မချင်း ရှယ်ယာရှင်များ မဲပေးနိုင်ပါသည်။
								</p>
							</div>
						)}
					</div>

					<button
						onClick={handleStop}
						disabled={loading}
						className="w-full sm:w-auto bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl shadow-sm transition-colors"
					>
						{loading ? 'ပိတ်နေပါသည်...' : '⏹ Stop Voting Now (ယခုပိတ်မည်)'}
					</button>
				</div>
			)}
		</div>
	);
}
