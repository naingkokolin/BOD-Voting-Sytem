// import { supabaseAdmin } from '@/lib/supabase';

// export default async function DashboardPage() {
// 	const { data: candidates } = await supabaseAdmin
// 		.from('candidates')
// 		.select('*, votes(vote_weight)');
// 	const { data: shareholders } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('share_count, has_voted');

// 	const totalShares =
// 		shareholders?.reduce((sum, s) => sum + s.share_count, 0) || 0;
// 	const votedShares =
// 		shareholders
// 			?.filter((s) => s.has_voted)
// 			.reduce((sum, s) => sum + s.share_count, 0) || 0;

// 	// Candidate တစ်ဦးချင်းစီ ရရှိသော မဲအလေးချိန် စုစုပေါင်း တွက်ချက်ခြင်း
// 	const results = (candidates || [])
// 		.map((c) => {
// 			const totalVotes =
// 				c.votes?.reduce(
// 					(sum: number, v: { vote_weight: number }) => sum + v.vote_weight,
// 					0,
// 				) || 0;
// 			return { ...c, totalVotes };
// 		})
// 		.sort((a, b) => b.totalVotes - a.totalVotes);

// 	return (
// 		<div className="space-y-6">
// 			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						စုစုပေါင်း ရှယ်ယာမဲ ပိုင်ခွင့်
// 					</p>
// 					<p className="text-3xl font-bold mt-1">{totalShares} မဲ</p>
// 				</div>
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						မဲပေးပြီးသည့် ရှယ်ယာမဲ အရေအတွက်
// 					</p>
// 					<p className="text-3xl font-bold text-emerald-600 mt-1">
// 						{votedShares} မဲ
// 					</p>
// 				</div>
// 			</div>

// 			<div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
// 				<h2 className="text-xl font-bold">
// 					BOD ရွေးကောက်ပွဲ လက်ရှိ မဲရလဒ်များ
// 				</h2>
// 				{results.map((c, index) => (
// 					<div
// 						key={c.id}
// 						className="border rounded-lg p-4 flex justify-between items-center"
// 					>
// 						<div>
// 							<span className="text-sm font-bold text-gray-400 mr-2">
// 								#{index + 1}
// 							</span>
// 							<span className="font-bold text-lg">{c.name}</span>
// 							<p className="text-sm text-gray-500 ml-6">{c.position}</p>
// 						</div>
// 						<div className="text-right">
// 							<span className="text-2xl font-bold text-blue-600">
// 								{c.totalVotes}
// 							</span>
// 							<span className="text-sm text-gray-500 ml-1">မဲ</span>
// 						</div>
// 					</div>
// 				))}
// 			</div>
// 		</div>
// 	);
// }

// import { supabaseAdmin } from '@/lib/supabase';
// import { AutoRefresh } from './_components/AutoRefresh';

// export default async function DashboardPage() {
// 	const { data: candidates } = await supabaseAdmin
// 		.from('candidates')
// 		.select('*, votes(vote_weight)');
// 	const { data: shareholders } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('share_count, has_voted');

// 	const totalShares =
// 		shareholders?.reduce((sum, s) => sum + s.share_count, 0) || 0;
// 	const votedShares =
// 		shareholders
// 			?.filter((s) => s.has_voted)
// 			.reduce((sum, s) => sum + s.share_count, 0) || 0;

// 	const results = (candidates || [])
// 		.map((c) => {
// 			const totalVotes =
// 				c.votes?.reduce(
// 					(sum: number, v: { vote_weight: number }) => sum + v.vote_weight,
// 					0,
// 				) || 0;
// 			return { ...c, totalVotes };
// 		})
// 		.sort((a, b) => b.totalVotes - a.totalVotes);

// 	return (
// 		<div className="space-y-6">
// 			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						စုစုပေါင်း ရှယ်ယာမဲ ပိုင်ခွင့်
// 					</p>
// 					<p className="text-3xl font-bold mt-1">{totalShares} မဲ</p>
// 				</div>
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						မဲပေးပြီးသည့် ရှယ်ယာမဲ အရေအတွက်
// 					</p>
// 					<p className="text-3xl font-bold text-emerald-600 mt-1">
// 						{votedShares} မဲ
// 					</p>
// 				</div>
// 			</div>

// 			<div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
// 				<div className="flex items-center justify-between">
// 					<h2 className="text-xl font-bold">
// 						BOD ရွေးကောက်ပွဲ လက်ရှိ မဲရလဒ်များ
// 					</h2>
// 					<AutoRefresh intervalMs={5000} />
// 				</div>

// 				{results.map((c, index) => (
// 					<div
// 						key={c.id}
// 						className="border rounded-lg p-4 flex justify-between items-center"
// 					>
// 						<div>
// 							<span className="text-sm font-bold text-gray-400 mr-2">
// 								#{index + 1}
// 							</span>
// 							<span className="font-bold text-lg">{c.name}</span>
// 							<p className="text-sm text-gray-500 ml-6">{c.position}</p>
// 						</div>
// 						<div className="text-right">
// 							<span className="text-2xl font-bold text-blue-600">
// 								{c.totalVotes}
// 							</span>
// 							<span className="text-sm text-gray-500 ml-1">မဲ</span>
// 						</div>
// 					</div>
// 				))}
// 			</div>
// 		</div>
// 	);
// }

// import { supabaseAdmin } from '@/lib/supabase';
// import { getElectionStatus } from '@/lib/actions';
// import { AutoRefresh } from './_components/AutoRefresh';
// import { VotingControl } from './_components/VotingControl';

// export default async function DashboardPage() {
// 	const electionSettings = await getElectionStatus();
// 	const { data: candidates } = await supabaseAdmin
// 		.from('candidates')
// 		.select('*, votes(vote_weight)');
// 	const { data: shareholders } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('share_count, has_voted');

// 	const totalShares =
// 		shareholders?.reduce((sum, s) => sum + s.share_count, 0) || 0;
// 	const votedShares =
// 		shareholders
// 			?.filter((s) => s.has_voted)
// 			.reduce((sum, s) => sum + s.share_count, 0) || 0;

// 	const results = (candidates || [])
// 		.map((c) => {
// 			const totalVotes =
// 				c.votes?.reduce(
// 					(sum: number, v: { vote_weight: number }) => sum + v.vote_weight,
// 					0,
// 				) || 0;
// 			return { ...c, totalVotes };
// 		})
// 		.sort((a, b) => b.totalVotes - a.totalVotes);

// 	return (
// 		<div className="space-y-6">
// 			{/* Voting Start / Stop Control Panel */}
// 			<VotingControl settings={electionSettings} />

// 			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						စုစုပေါင်း ရှယ်ယာမဲ ပိုင်ခွင့်
// 					</p>
// 					<p className="text-3xl font-bold mt-1">{totalShares} မဲ</p>
// 				</div>
// 				<div className="bg-white p-6 rounded-xl shadow-sm border">
// 					<p className="text-sm text-gray-500">
// 						မဲပေးပြီးသည့် ရှယ်ယာမဲ အရေအတွက်
// 					</p>
// 					<p className="text-3xl font-bold text-emerald-600 mt-1">
// 						{votedShares} မဲ
// 					</p>
// 				</div>
// 			</div>

// 			<div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
// 				<div className="flex items-center justify-between">
// 					<h2 className="text-xl font-bold">
// 						BOD ရွေးကောက်ပွဲ လက်ရှိ မဲရလဒ်များ
// 					</h2>
// 					<AutoRefresh intervalMs={60000} />
// 				</div>

// 				{results.map((c, index) => (
// 					<div
// 						key={c.id}
// 						className="border rounded-lg p-4 flex justify-between items-center"
// 					>
// 						<div>
// 							<span className="text-sm font-bold text-gray-400 mr-2">
// 								#{index + 1}
// 							</span>
// 							<span className="font-bold text-lg">{c.name}</span>
// 							<p className="text-sm text-gray-500 ml-6">{c.position}</p>
// 						</div>
// 						<div className="text-right">
// 							<span className="text-2xl font-bold text-blue-600">
// 								{c.totalVotes}
// 							</span>
// 							<span className="text-sm text-gray-500 ml-1">မဲ</span>
// 						</div>
// 					</div>
// 				))}
// 			</div>
// 		</div>
// 	);
// }

import { supabaseAdmin } from '@/lib/supabase';
import { getElectionStatus } from '@/lib/actions';
import { AutoRefresh } from './_components/AutoRefresh';
import { VotingControl } from './_components/VotingControl';

export const instant = false;

export default async function DashboardPage() {
	// ၃ ခုလုံးကို တစ်ပြိုင်နက်တည်း အမြန်ဆွဲထုတ်ခြင်း (Parallel Fetching)
	const [electionSettings, { data: candidates }, { data: shareholders }] =
		await Promise.all([
			getElectionStatus(),
			supabaseAdmin.from('candidates').select('*, votes(vote_weight)'),
			supabaseAdmin.from('shareholders').select('share_count, has_voted'),
		]);

	const totalShares =
		shareholders?.reduce((sum, s) => sum + s.share_count, 0) || 0;
	const votedShares =
		shareholders
			?.filter((s) => s.has_voted)
			.reduce((sum, s) => sum + s.share_count, 0) || 0;

	const results = (candidates || [])
		.map((c) => {
			const totalVotes =
				c.votes?.reduce(
					(sum: number, v: { vote_weight: number }) => sum + v.vote_weight,
					0,
				) || 0;
			return { ...c, totalVotes };
		})
		.sort((a, b) => b.totalVotes - a.totalVotes);

	return (
		<div className="space-y-6">
			<VotingControl settings={electionSettings} />

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="bg-white p-6 rounded-xl shadow-sm border">
					<p className="text-sm text-gray-500">
						စုစုပေါင်း ရှယ်ယာမဲ ပိုင်ခွင့်
					</p>
					<p className="text-3xl font-bold mt-1">{totalShares} မဲ</p>
				</div>
				<div className="bg-white p-6 rounded-xl shadow-sm border">
					<p className="text-sm text-gray-500">
						မဲပေးပြီးသည့် ရှယ်ယာမဲ အရေအတွက်
					</p>
					<p className="text-3xl font-bold text-emerald-600 mt-1">
						{votedShares} မဲ
					</p>
				</div>
			</div>

			<div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-bold">
						BOD ရွေးကောက်ပွဲ လက်ရှိ မဲရလဒ်များ
					</h2>
					<AutoRefresh intervalMs={15000} />
				</div>

				{results.map((c, index) => (
					<div
						key={c.id}
						className="border rounded-lg p-4 flex justify-between items-center"
					>
						<div>
							<span className="text-sm font-bold text-gray-400 mr-2">
								#{index + 1}
							</span>
							<span className="font-bold text-lg">{c.name}</span>
							<p className="text-sm text-gray-500 ml-6">{c.position}</p>
						</div>
						<div className="text-right">
							<span className="text-2xl font-bold text-blue-600">
								{c.totalVotes}
							</span>
							<span className="text-sm text-gray-500 ml-1">မဲ</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
