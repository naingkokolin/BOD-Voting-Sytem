'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { adminLogout } from '@/lib/actions';

const navItems = [
	{ href: '/dashboard', label: 'မဲရလဒ်များ' },
	{ href: '/dashboard/candidates', label: 'BOD လောင်းများ' },
	{ href: '/dashboard/shareholders', label: 'ရှယ်ယာရှင် & Link များ' },
	{ href: '/dashboard/report', label: '📄 Report ထုတ်ရန်' },
];

export function AdminNavbar() {
	const pathname = usePathname();

	return (
		<nav className="print:hidden bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
			<div className="flex flex-wrap items-center gap-3 md:gap-4">
				<span className="font-bold text-lg mr-2">BOD Voting Admin</span>

				{navItems.map((item) => {
					const isActive = pathname === item.href;
					return (
						<Link
							key={item.href}
							href={item.href}
							className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
								isActive
									? 'bg-blue-600 text-white shadow-sm' // လက်ရှိရောက်နေသော Link ပုံစံ
									: 'text-slate-300 hover:text-white hover:bg-slate-800' // မရောက်သေးသော Link ပုံစံ
							}`}
						>
							{item.label}
						</Link>
					);
				})}
			</div>

			<form action={adminLogout}>
				<button
					type="submit"
					className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg font-medium transition-colors"
				>
					Logout
				</button>
			</form>
		</nav>
	);
}
