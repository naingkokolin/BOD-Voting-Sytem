// import { supabaseAdmin } from '@/lib/supabase';
// import { AddShareholderForm } from './_components/AddShareholderForm';
// import { CopyButton } from 'next/dist/next-devtools/dev-overlay/components/copy-button';

// export default async function ShareholdersPage() {
// 	const { data: shareholders } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('*')
// 		.order('created_at', { ascending: false });

// 	return (
// 		<div className="space-y-8">
// 			<div className="bg-white p-6 rounded-xl shadow-sm border">
// 				<h2 className="text-xl font-bold mb-4">ရှယ်ယာရှင် အသစ်ထည့်ရန်</h2>
// 				<AddShareholderForm />
// 			</div>

// 			<div className="bg-white p-6 rounded-xl shadow-sm border overflow-x-auto">
// 				<h3 className="text-lg font-bold mb-4">
// 					ရှယ်ယာရှင် စာရင်းနှင့် သီးသန့် မဲပေးရန် Link များ
// 				</h3>
// 				<table className="w-full text-left border-collapse text-sm">
// 					<thead>
// 						<tr className="border-b bg-gray-50">
// 							<th className="p-3">အမည်</th>
// 							<th className="p-3">ရှယ်ယာ (မဲပိုင်ခွင့်)</th>
// 							<th className="p-3">အခြေအနေ</th>
// 							<th className="p-3">ပို့ပေးရမည့် Link (Copy ကူးရန်)</th>
// 						</tr>
// 					</thead>
// 					<tbody className="divide-y">
// 						{shareholders?.map((sh) => (
// 							<tr key={sh.id}>
// 								<td className="p-3 font-medium">{sh.name}</td>
// 								<td className="p-3 font-bold text-blue-600">
// 									{sh.share_count} မဲ
// 								</td>
// 								<td className="p-3">
// 									{sh.has_voted ? (
// 										<span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
// 											မဲပေးပြီး
// 										</span>
// 									) : (
// 										<span className="bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs font-semibold">
// 											မပေးရသေး
// 										</span>
// 									)}
// 								</td>
// 								<td className="p-3">
// 									<code className="bg-gray-100 px-2 py-1 rounded text-xs select-all">
// 										/vote/{sh.vote_token}
// 									</code>
// 								</td>
// 							</tr>
// 						))}
// 					</tbody>
// 				</table>
// 			</div>
// 		</div>
// 	);
// }

import { supabaseAdmin } from '@/lib/supabase';
import { AddShareholderForm } from './_components/AddShareholderForm';
import { CopyLinkButton } from './_components/CopyLinkButton';

export default async function ShareholdersPage() {
	const { data: shareholders } = await supabaseAdmin
		.from('shareholders')
		.select('*')
		.order('created_at', { ascending: false });

	return (
		<div className="space-y-8">
			<div className="bg-white p-6 rounded-xl shadow-sm border">
				<h2 className="text-xl font-bold mb-4">ရှယ်ယာရှင် အသစ်ထည့်ရန်</h2>
				<AddShareholderForm />
			</div>

			<div className="bg-white p-6 rounded-xl shadow-sm border overflow-x-auto">
				<h3 className="text-lg font-bold mb-4">
					ရှယ်ယာရှင် စာရင်းနှင့် သီးသန့် မဲပေးရန် Link များ
				</h3>
				<table className="w-full text-left border-collapse text-sm">
					<thead>
						<tr className="border-b bg-gray-50">
							<th className="p-3">အမည်</th>
							<th className="p-3">ရှယ်ယာ (မဲပိုင်ခွင့်)</th>
							<th className="p-3">အခြေအနေ</th>
							<th className="p-3">ပို့ပေးရမည့် Link</th>
						</tr>
					</thead>
					<tbody className="divide-y">
						{shareholders?.map((sh) => (
							<tr key={sh.id}>
								<td className="p-3 font-medium">{sh.name}</td>
								<td className="p-3 font-bold text-blue-600">
									{sh.share_count} မဲ
								</td>
								<td className="p-3">
									{sh.has_voted ? (
										<span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
											မဲပေးပြီး
										</span>
									) : (
										<span className="bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs font-semibold">
											မပေးရသေး
										</span>
									)}
								</td>
								<td className="p-3">
									<CopyLinkButton token={sh.vote_token} />
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
