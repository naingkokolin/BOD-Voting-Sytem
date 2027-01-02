import { supabaseAdmin } from '@/lib/supabase';
import { getElectionStatus } from '@/lib/actions';
import { PrintReportButton } from './_components/PrintReportButton';

export const instant = false;

function formatMyanmarTime(isoString?: string | null) {
	if (!isoString) return '—';
	return new Date(isoString).toLocaleString('en-GB', {
		timeZone: 'Asia/Yangon',
		year: 'numeric',
		month: 'short',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hour12: true,
	});
}

export default async function ReportPage() {
	const [election, { data: candidates }, { data: shareholders }] =
		await Promise.all([
			getElectionStatus(),
			supabaseAdmin.from('candidates').select('*, votes(vote_weight)'),
			supabaseAdmin
				.from('shareholders')
				.select('id, name, share_count, has_voted'),
		]);

	const totalVoters = shareholders?.length || 0;
	const votedVoters = shareholders?.filter((s) => s.has_voted).length || 0;
	const voterTurnoutPercent =
		totalVoters > 0 ? ((votedVoters / totalVoters) * 100).toFixed(1) : '0.0';

	const totalEligibleShares =
		shareholders?.reduce((sum, s) => sum + s.share_count, 0) || 0;
	const totalCastShares =
		shareholders
			?.filter((s) => s.has_voted)
			.reduce((sum, s) => sum + s.share_count, 0) || 0;
	const shareTurnoutPercent =
		totalEligibleShares > 0
			? ((totalCastShares / totalEligibleShares) * 100).toFixed(1)
			: '0.0';

	// Candidate ရလဒ်များ တွက်ချက်ခြင်း
	const rankedCandidates = (candidates || [])
		.map((c) => {
			const votesReceived =
				c.votes?.reduce(
					(sum: number, v: { vote_weight: number }) => sum + v.vote_weight,
					0,
				) || 0;
			const percentage =
				totalCastShares > 0
					? ((votesReceived / totalCastShares) * 100).toFixed(2)
					: '0.00';
			return { ...c, votesReceived, percentage };
		})
		.sort((a, b) => b.votesReceived - a.votesReceived);

	const topWinner =
		rankedCandidates.length > 0 && rankedCandidates[0].votesReceived > 0
			? rankedCandidates[0]
			: null;

	const endTimeDisplay =
		election.status === 'stopped'
			? formatMyanmarTime(election.updated_at)
			: election.stop_mode === 'timer' && election.end_time
				? `${formatMyanmarTime(election.end_time)} (သတ်မှတ်ချိန်)`
				: 'မပိတ်သိမ်းရသေးပါ (In Progress)';

	return (
		<div className="space-y-6">
			{/* အပေါ်ပိုင်း Download / Print Action Bar */}
			<div className="print:hidden flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border shadow-sm">
				<div>
					<h1 className="text-lg font-bold text-gray-900">
						ရွေးကောက်ပွဲ ရလဒ် အစီရင်ခံစာ
					</h1>
					<p className="text-xs text-gray-500">
						PDF အဖြစ် သိမ်းဆည်းရန် ညာဘက်ခလုတ်ကို နှိပ်ပြီး "Save as PDF" ကို
						ရွေးပါ။
					</p>
				</div>
				<PrintReportButton />
			</div>

			{/* Print ထုတ်မည့် အဓိက Report စာရွက် */}
			<div className="bg-white p-8 md:p-10 rounded-2xl border shadow-sm space-y-8 print:shadow-none print:border-none print:p-0">
				{/* Report Header */}
				<div className="border-b-2 border-slate-900 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-blue-700">
							Official Election Summary Report
						</p>
						<h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">
							BOD ရွေးကောက်ပွဲ မဲရလဒ် အစီရင်ခံစာ
						</h2>
					</div>
					<div className="text-left sm:text-right text-xs text-gray-500 space-y-1">
						<p>
							အခြေအနေ:{' '}
							<span className="font-bold text-slate-800">
								{election.status === 'stopped'
									? 'ပြီးဆုံးပြီး (Closed)'
									: election.status === 'active'
										? 'မဲပေးနေဆဲ (Live)'
										: 'မစတင်ရသေးပါ'}
							</span>
						</p>
						<p>
							ထုတ်ပြန်သည့်အချိန်: {formatMyanmarTime(new Date().toISOString())}
						</p>
					</div>
				</div>

				{/* မဲပေးချိန် မှတ်တမ်း (Timeline) */}
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
					<div>
						<span className="text-gray-500 block text-xs">
							မဲပေးခြင်း စတင်သည့်အချိန် (Start Time)
						</span>
						<span className="font-bold text-slate-900">
							{formatMyanmarTime(election.started_at)}
						</span>
					</div>
					<div>
						<span className="text-gray-500 block text-xs">
							မဲပေးခြင်း ပြီးဆုံးသည့်အချိန် (End Time)
						</span>
						<span className="font-bold text-slate-900">{endTimeDisplay}</span>
					</div>
				</div>

				{/* အနိုင်ရရှိသူ Highlight Box */}
				{topWinner && (
					<div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-500/40 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
						<div className="space-y-1">
							<span className="inline-block bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
								🏆 အများဆုံးမဲဖြင့် အနိုင်ရရှိသူ (Leading / Winner)
							</span>
							<h3 className="text-2xl font-extrabold text-slate-900 pt-1">
								{topWinner.name}
							</h3>
							<p className="text-sm text-slate-600">{topWinner.position}</p>
						</div>
						<div className="sm:text-right bg-white/80 px-5 py-3 rounded-xl border border-emerald-200">
							<p className="text-xs text-gray-500">ရရှိမဲနှင့် ရာခိုင်နှုန်း</p>
							<p className="text-2xl font-extrabold text-emerald-700">
								{topWinner.votesReceived} မဲ{' '}
								<span className="text-base font-bold">
									({topWinner.percentage}%)
								</span>
							</p>
						</div>
					</div>
				)}

				{/* မဲပေးသူ ဦးရေနှင့် ရှယ်ယာ အချိုးအစား (Turnout Cards) */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<div className="p-4 rounded-xl border bg-white">
						<p className="text-xs text-gray-500">မဲပေးခွင့်ရှိသူ စုစုပေါင်း</p>
						<p className="text-2xl font-bold text-slate-900 mt-1">
							{totalVoters} ဦး
						</p>
					</div>
					<div className="p-4 rounded-xl border bg-white">
						<p className="text-xs text-gray-500">လာရောက်မဲပေးသူ</p>
						<p className="text-2xl font-bold text-blue-600 mt-1">
							{votedVoters} ဦး{' '}
							<span className="text-xs font-normal text-gray-500">
								({voterTurnoutPercent}%)
							</span>
						</p>
					</div>
					<div className="p-4 rounded-xl border bg-white">
						<p className="text-xs text-gray-500">စုစုပေါင်း ရှယ်ယာမဲ</p>
						<p className="text-2xl font-bold text-slate-900 mt-1">
							{totalEligibleShares} မဲ
						</p>
					</div>
					<div className="p-4 rounded-xl border bg-white">
						<p className="text-xs text-gray-500">အသုံးပြုပြီး ရှယ်ယာမဲ</p>
						<p className="text-2xl font-bold text-emerald-600 mt-1">
							{totalCastShares} မဲ{' '}
							<span className="text-xs font-normal text-gray-500">
								({shareTurnoutPercent}%)
							</span>
						</p>
					</div>
				</div>

				{/* ကိုယ်စားလှယ်လောင်း တစ်ဦးချင်းစီ ရလဒ် ဇယား */}
				<div className="space-y-3">
					<h3 className="text-lg font-bold text-slate-900">
						ပါဝင်အရွေးခံသူများနှင့် မဲရလဒ် အသေးစိတ် ({rankedCandidates.length}{' '}
						ဦး)
					</h3>
					<div className="border rounded-xl overflow-hidden">
						<table className="w-full text-left border-collapse text-sm">
							<thead>
								<tr className="bg-slate-900 text-white">
									<th className="p-3.5 w-16 text-center">အဆင့်</th>
									<th className="p-3.5">ကိုယ်စားလှယ်လောင်း အမည်</th>
									<th className="p-3.5">ရာထူး</th>
									<th className="p-3.5 text-right">ရရှိမဲ</th>
									<th className="p-3.5 text-right w-32">ရာခိုင်နှုန်း</th>
								</tr>
							</thead>
							<tbody className="divide-y">
								{rankedCandidates.map((c, idx) => (
									<tr
										key={c.id}
										className={
											idx === 0 && c.votesReceived > 0
												? 'bg-emerald-50/50 font-semibold'
												: ''
										}
									>
										<td className="p-3.5 text-center font-bold text-gray-500">
											#{idx + 1}
										</td>
										<td className="p-3.5 text-slate-900">
											{c.name}
											{idx === 0 && c.votesReceived > 0 && (
												<span className="ml-2 text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
													Winner
												</span>
											)}
										</td>
										<td className="p-3.5 text-gray-600">{c.position}</td>
										<td className="p-3.5 text-right font-bold text-blue-700">
											{c.votesReceived} မဲ
										</td>
										<td className="p-3.5 text-right">
											<div className="font-bold text-slate-800">
												{c.percentage}%
											</div>
											<div className="w-full bg-gray-200 h-1.5 rounded-full mt-1 overflow-hidden">
												<div
													className="bg-blue-600 h-full rounded-full"
													style={{
														width: `${Math.min(100, parseFloat(c.percentage))}%`,
													}}
												/>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				{/* Footer Signature Line (Print ထုတ်လျှင် လက်မှတ်ထိုးရန် နေရာ) */}
				<div className="pt-10 border-t flex justify-between items-end text-xs text-gray-500">
					<div>
						<p>Generated by BOD Voting System</p>
					</div>
					<div className="text-center space-y-6">
						<div className="w-48 border-b border-gray-400"></div>
						<p>ရွေးကောက်ပွဲ ကော်မရှင် / Admin အတည်ပြုလက်မှတ်</p>
					</div>
				</div>
			</div>
		</div>
	);
}
