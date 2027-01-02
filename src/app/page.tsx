import Link from 'next/link';

export default function HomePage() {
	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
			<div className="bg-white p-8 rounded-2xl shadow-sm border max-w-md w-full space-y-6">
				<div className="space-y-2">
					<h1 className="text-2xl font-bold text-gray-900">
						BOD Voting System
					</h1>
					<p className="text-sm text-gray-500">
						ရှယ်ယာရှင်များအတွက် BOD ရွေးကောက်ပွဲ မဲပေးစနစ် ဖြစ်ပါသည်။
					</p>
				</div>

				<div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-xs leading-relaxed">
					<b>ရှယ်ယာရှင်များသို့ အသိပေးချက်:</b> မဲပေးရန်အတွက် Admin ထံမှ
					ပေးပို့ထားသော သင်၏ ကိုယ်ပိုင် Link အပြည့်အစုံကို နှိပ်၍ ဝင်ရောက်ပါ။
				</div>

				<div className="pt-2 border-t">
					<Link
						href="/login"
						className="inline-block w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
					>
						Admin Login သို့ သွားရန် →
					</Link>
				</div>
			</div>
		</div>
	);
}
