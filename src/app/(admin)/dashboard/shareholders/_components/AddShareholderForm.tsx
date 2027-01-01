'use client';

import { useRef, useState } from 'react';
import { addShareholder } from '@/lib/actions';

export function AddShareholderForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const isSubmitting = useRef(false);
	const [loading, setLoading] = useState(false);

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (isSubmitting.current) return;

		isSubmitting.current = true;
		setLoading(true);

		try {
			const formData = new FormData(e.currentTarget);
			await addShareholder(formData);
			formRef.current?.reset();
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
				placeholder="ရှယ်ယာရှင် အမည်"
				className="border rounded-lg px-3 py-2"
			/>
			<input
				name="nrc_or_phone"
				placeholder="ဖုန်းနံပါတ် သို့မဟုတ် မှတ်ပုံတင်"
				className="border rounded-lg px-3 py-2"
			/>
			<input
				name="share_count"
				type="number"
				min="1"
				required
				placeholder="ရှယ်ယာအစု အရေအတွက် (ဥပမာ - 10)"
				className="border rounded-lg px-3 py-2"
			/>
			<button
				type="submit"
				disabled={loading}
				className="md:col-span-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold py-2 rounded-lg"
			>
				{loading ? 'ထည့်သွင်းနေပါသည်...' : '+ ရှယ်ယာရှင် ထည့်ပြီး Link ထုတ်မည်'}
			</button>
		</form>
	);
}
