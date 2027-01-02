'use client';

export function PrintReportButton() {
	return (
		<button
			type="button"
			onClick={() => window.print()}
			className="print:hidden inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors text-sm"
		>
			<span>🖨️</span>
			<span>Print / Save as PDF (Download)</span>
		</button>
	);
}
