'use client';

import { useFormStatus } from 'react-dom';

export function SubmitButton({
	text,
	className,
}: {
	text: string;
	className?: string;
}) {
	const { pending } = useFormStatus();

	return (
		<button
			type="submit"
			disabled={pending}
			className={`${className} disabled:opacity-50 disabled:cursor-not-allowed`}
		>
			{pending ? 'ထည့်သွင်းနေပါသည်...' : text}
		</button>
	);
}
