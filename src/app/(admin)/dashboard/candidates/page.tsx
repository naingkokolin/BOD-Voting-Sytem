import { supabaseAdmin } from '@/lib/supabase';
import { AddCandidateForm } from './_components/AddCandidateForm';

export default async function CandidatesPage() {
	const { data: candidates } = await supabaseAdmin
		.from('candidates')
		.select('*')
		.order('created_at', { ascending: true });

	return (
		<div className="space-y-8">
			<div className="bg-white p-6 rounded-xl shadow-sm border">
				<h2 className="text-xl font-bold mb-4">
					BOD ကိုယ်စားလှယ်လောင်း အသစ်ထည့်ရန်
				</h2>
				<AddCandidateForm />
			</div>

			<div className="bg-white p-6 rounded-xl shadow-sm border">
				<h3 className="text-lg font-bold mb-4">
					BOD လောင်းများ စာရင်း ({candidates?.length || 0} ဦး)
				</h3>
				<div className="divide-y">
					{candidates?.map((c) => (
						<div key={c.id} className="py-3 flex justify-between items-center">
							<div>
								<p className="font-semibold">{c.name}</p>
								<p className="text-sm text-gray-500">
									{c.position} {c.bio && `• ${c.bio}`}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
