export default function DashboardLoading() {
	return (
		<div className="flex items-center justify-center py-20">
			<div className="flex items-center gap-3 text-gray-600 font-medium">
				<div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
				<span>အချက်အလက်များ ရယူနေပါသည်...</span>
			</div>
		</div>
	);
}
