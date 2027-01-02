import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { adminLogout } from '@/lib/actions';
import { AdminNavbar } from '@/app/(admin)/_components/AdminNavBar';

export const instant = false;

export default async function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const cookieStore = await cookies();
	const session = cookieStore.get('admin_session');

	if (!session || session.value !== 'authenticated') {
		redirect('/login');
	}

	return (
		<div className="min-h-screen bg-gray-50 text-gray-900">
			{/* <nav className="print:hidden bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
				<div className="flex items-center gap-6">
					<span className="font-bold text-lg">BOD Voting Admin</span>
					<Link href="/dashboard" className="hover:text-blue-300 text-sm">
						မဲရလဒ်များ
					</Link>
					<Link
						href="/dashboard/candidates"
						className="hover:text-blue-300 text-sm"
					>
						BOD လောင်းများ
					</Link>
					<Link
						href="/dashboard/shareholders"
						className="hover:text-blue-300 text-sm"
					>
						ရှယ်ယာရှင် & Link များ
					</Link>
					<Link
						href="/dashboard/report"
						className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-sm font-medium"
					>
						📄 Report ထုတ်ရန်
					</Link>
				</div>
				<form action={adminLogout}>
					<button
						type="submit"
						className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
					>
						Logout
					</button>
				</form>
			</nav> */}

			<AdminNavbar />

			<main className="max-w-5xl mx-auto p-6">{children}</main>
		</div>
	);
}
