'use client';

import { useState } from 'react';
import { adminLogin } from '@/lib/actions';

export default function LoginPage() {
	const [error, setError] = useState('');

	async function handleSubmit(formData: FormData) {
		const res = await adminLogin(formData);
		if (res?.error) setError(res.error);
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
			<form
				action={handleSubmit}
				className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-4"
			>
				<h1 className="text-2xl font-bold text-center text-gray-800">
					Admin Login
				</h1>
				{error && <p className="text-red-500 text-sm text-center">{error}</p>}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						Admin Password
					</label>
					<input
						type="password"
						name="password"
						required
						placeholder="••••••••"
						className="w-full border rounded-lg px-3 py-2 text-black"
					/>
				</div>
				<button
					type="submit"
					className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
				>
					Login ဝင်မည်
				</button>
			</form>
		</div>
	);
}
