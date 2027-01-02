export const instant = false;

// import { supabaseAdmin } from '@/lib/supabase';
// import VotingForm from './_components/VotingForm';

// export default async function VotePage({
// 	params,
// }: {
// 	params: Promise<{ token: string }>;
// }) {
// 	const { token } = await params;

// 	const { data: shareholder } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('*')
// 		.eq('vote_token', token)
// 		.single();

// 	if (!shareholder) {
// 		return (
// 			<div className="min-h-screen flex items-center justify-center p-4">
// 				<div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 text-center">
// 					<h1 className="text-xl font-bold">
// 						မဲပေးခွင့် Link မှားယွင်းနေပါသည်
// 					</h1>
// 					<p className="text-sm mt-2">
// 						ကျေးဇူးပြု၍ Admin ထံမှ ရရှိသော Link အမှန်ကို ပြန်လည်စစ်ဆေးပါ။
// 					</p>
// 				</div>
// 			</div>
// 		);
// 	}

// 	if (shareholder.has_voted) {
// 		return (
// 			<div className="min-h-screen flex items-center justify-center p-4">
// 				<div className="bg-emerald-50 text-emerald-800 p-8 rounded-xl border border-emerald-200 text-center max-w-md">
// 					<h1 className="text-2xl font-bold">မဲပေးခြင်း အောင်မြင်ပါသည်</h1>
// 					<p className="mt-2 text-sm">
// 						<b>{shareholder.name}</b> ၏ ရှယ်ယာ ({shareholder.share_count} စု)
// 						အတွက် မဲစာရင်းကို စနစ်ထဲသို့ မှတ်တမ်းတင်ပြီး ဖြစ်ပါသည်။
// 					</p>
// 				</div>
// 			</div>
// 		);
// 	}

// 	const { data: candidates } = await supabaseAdmin
// 		.from('candidates')
// 		.select('*')
// 		.order('created_at');

// 	return (
// 		<div className="min-h-screen bg-gray-100 py-8">
// 			<VotingForm
// 				token={token}
// 				shareholderName={shareholder.name}
// 				maxVotes={shareholder.share_count}
// 				candidates={candidates || []}
// 			/>
// 		</div>
// 	);
// }

import { supabaseAdmin } from '@/lib/supabase';
import { getElectionStatus } from '@/lib/actions';
import VotingForm from './_components/VotingForm';
import { AutoRefresh } from '@/app/(admin)/dashboard/_components/AutoRefresh';

export default async function VotePage({
	params,
}: {
	params: Promise<{ token: string }>;
}) {
	const { token } = await params;

	const { data: shareholder } = await supabaseAdmin
		.from('shareholders')
		.select('*')
		.eq('vote_token', token)
		.single();

	if (!shareholder) {
		return (
			<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
				<div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 text-center max-w-md">
					<h1 className="text-xl font-bold">
						မဲပေးခွင့် Link မှားယွင်းနေပါသည်
					</h1>
					<p className="text-sm mt-2">
						ကျေးဇူးပြု၍ Admin ထံမှ ရရှိသော Link အမှန်ကို ပြန်လည်စစ်ဆေးပါ။
					</p>
				</div>
			</div>
		);
	}

	// မဲပေးပြီးသား ဖြစ်ပါက
	if (shareholder.has_voted) {
		return (
			<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
				<div className="bg-emerald-50 text-emerald-800 p-8 rounded-xl border border-emerald-200 text-center max-w-md">
					<h1 className="text-2xl font-bold">မဲပေးခြင်း အောင်မြင်ပါသည်</h1>
					<p className="mt-2 text-sm">
						<b>{shareholder.name}</b> ၏ ရှယ်ယာ ({shareholder.share_count} စု)
						အတွက် မဲစာရင်းကို စနစ်ထဲသို့ မှတ်တမ်းတင်ပြီး ဖြစ်ပါသည်။
					</p>
				</div>
			</div>
		);
	}

	// ရွေးကောက်ပွဲ အဖွင့်/အပိတ် အခြေအနေ စစ်ဆေးခြင်း
	const election = await getElectionStatus();

	// if (election.status === 'not_started') {
	// 	return (
	// 		<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
	// 			<div className="bg-amber-50 text-amber-900 p-8 rounded-2xl border border-amber-200 text-center max-w-md space-y-3">
	// 				<h1 className="text-xl font-bold">မဲပေးခြင်း မစတင်ရသေးပါ</h1>
	// 				<p className="text-sm">
	// 					မင်္ဂလာပါ <b>{shareholder.name}</b> (ရှယ်ယာ{' '}
	// 					{shareholder.share_count} စု)။
	// 					<br />
	// 					Admin မှ မဲပေးခြင်း စတင်ဖွင့်လှစ်ပေးသည်အထိ ခေတ္တစောင့်ဆိုင်းပြီး
	// 					စာမျက်နှာကို ပြန်လည် Refresh ပြုလုပ်ပါ။
	// 				</p>
	// 			</div>
	// 		</div>
	// 	);
	// }

	if (election.status === 'not_started') {
		return (
			<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
				<div className="bg-amber-50 text-amber-900 p-8 rounded-2xl border border-amber-200 text-center max-w-md space-y-4">
					<h1 className="text-xl font-bold">မဲပေးခြင်း မစတင်ရသေးပါ</h1>
					<p className="text-sm">
						မင်္ဂလာပါ <b>{shareholder.name}</b> (ရှယ်ယာ{' '}
						{shareholder.share_count} စု)။
						<br />
						Admin မှ မဲပေးခြင်း စတင်ဖွင့်လှစ်ပေးသည်အထိ ခေတ္တစောင့်ဆိုင်းပေးပါ။
						(ဖွင့်လှစ်သည်နှင့် အလိုအလျောက် ပွင့်လာပါမည်)
					</p>
					<AutoRefresh intervalMs={4000} />
				</div>
			</div>
		);
	}

	// if (election.status === 'stopped') {
	// 	return (
	// 		<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
	// 			<div className="bg-red-50 text-red-800 p-8 rounded-2xl border border-red-200 text-center max-w-md space-y-3">
	// 				<h1 className="text-xl font-bold">မဲပေးချိန် ပြီးဆုံးသွားပါပြီ</h1>
	// 				<p className="text-sm">
	// 					BOD ရွေးကောက်ပွဲ မဲပေးချိန် ပိတ်သိမ်းသွားပြီ ဖြစ်ပါသည်။
	// 				</p>
	// 			</div>
	// 		</div>
	// 	);
	// }

	if (election.status === 'stopped') {
		return (
			<div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
				<div className="bg-red-50 text-red-800 p-8 rounded-2xl border border-red-200 text-center max-w-md space-y-4">
					<h1 className="text-xl font-bold">မဲပေးချိန် ပြီးဆုံးသွားပါပြီ</h1>
					<p className="text-sm">
						BOD ရွေးကောက်ပွဲ မဲပေးချိန် ပိတ်သိမ်းထားပါသည်။ (Admin မှ
						ပြန်လည်ဖွင့်လှစ်ပေးပါက အလိုအလျောက် ပြန်ပွင့်လာပါမည်)
					</p>
					<AutoRefresh intervalMs={4000} />
				</div>
			</div>
		);
	}

	const { data: candidates } = await supabaseAdmin
		.from('candidates')
		.select('*')
		.order('created_at');

	return (
		<div className="min-h-screen bg-gray-100 py-8">
			<VotingForm
				token={token}
				shareholderName={shareholder.name}
				maxVotes={shareholder.share_count}
				candidates={candidates || []}
				stopMode={election.stop_mode}
				endTime={election.end_time}
			/>
		</div>
	);
}
