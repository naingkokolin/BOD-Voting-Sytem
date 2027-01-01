'use client';

import { useRef, useState } from 'react';
import { addCandidate } from '@/lib/actions';

export function AddCandidateForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const isSubmitting = useRef(false); // ၂ ခါ မဝင်အောင် Lock ခတ်မည့်အရာ
	const [loading, setLoading] = useState(false);

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (isSubmitting.current) return; // Lock ကျနေရင် ချက်ချင်း ရပ်မည်

		isSubmitting.current = true;
		setLoading(true);

		try {
			const formData = new FormData(e.currentTarget);
			await addCandidate(formData);
			formRef.current?.reset(); // ထည့်ပြီးရင် အကွက်တွေ ပြန်ရှင်းမည်
		} finally {
			isSubmitting.current = false;
			setLoading(false);
		}
	}

	return (
		<form
			ref={formRef}
			onSubmit={handleSubmit}
			className="grid grid-cols-1 md:grid-cols-3 gap-4"
		>
			<input
				name="name"
				required
				placeholder="အမည် (ဥပမာ - ဦးအောင်မြတ်)"
				className="border rounded-lg px-3 py-2"
			/>
			<input
				name="position"
				placeholder="ရာထူး (Default: Board of Director)"
				className="border rounded-lg px-3 py-2"
			/>
			<input
				name="bio"
				placeholder="ကိုယ်ရေးအကျဉ်း (Optional)"
				className="border rounded-lg px-3 py-2"
			/>
			<button
				type="submit"
				disabled={loading}
				className="md:col-span-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-2 rounded-lg"
			>
				{loading ? 'ထည့်သွင်းနေပါသည်...' : '+ စာရင်းထည့်မည်'}
			</button>
		</form>
	);
}
