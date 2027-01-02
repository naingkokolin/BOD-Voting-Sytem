'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { supabaseAdmin } from './supabase';

export async function adminLogin(formData: FormData) {
	const password = formData.get('password') as string;

	if (password === process.env.ADMIN_PASSWORD) {
		const cookieStore = await cookies();
		cookieStore.set('admin_session', 'authenticated', {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			path: '/',
			maxAge: 60 * 60 * 24,
		});
		redirect('/dashboard');
	} else {
		return { error: 'Password မှားယွင်းနေပါသည်' };
	}
}

export async function adminLogout() {
	const cookieStore = await cookies();
	cookieStore.delete('admin_session');
	redirect('/login');
}

export async function addCandidate(formData: FormData) {
	const name = formData.get('name') as string;
	const position = (formData.get('position') as string) || 'Board of Director';
	const bio = formData.get('bio') as string;

	if (!name) return;

	await supabaseAdmin.from('candidates').insert({
		name,
		position,
		bio,
	});

	const { error } = await supabaseAdmin.from('candidates').insert({
		name,
		position,
		bio,
	});

	if (error) {
		console.error('Supabase Insert Error:', error);
	}

	revalidatePath('/dashboard/candidates');
	revalidatePath('/dashboard');
}

export async function addShareholder(formData: FormData) {
	const name = formData.get('name') as string;
	const nrc_or_phone = formData.get('nrc_or_phone') as string;
	const share_count = parseInt(formData.get('share_count') as string, 10);

	if (!name || isNaN(share_count) || share_count <= 0) return;

	await supabaseAdmin.from('shareholders').insert({
		name,
		nrc_or_phone,
		share_count,
	});

	revalidatePath('/dashboard/shareholders');
	revalidatePath('/dashboard');
}

// export async function submitVotes(
// 	token: string,
// 	allocations: Record<string, number>,
// ) {
// 	const { data: shareholder, error: shError } = await supabaseAdmin
// 		.from('shareholders')
// 		.select('*')
// 		.eq('vote_token', token)
// 		.single();

// 	if (shError || !shareholder) {
// 		return { error: 'မဲပေးခွင့် Link မှားယွင်းနေပါသည်' };
// 	}

// 	if (shareholder.has_voted) {
// 		return { error: 'သင်သည် မဲပေးပြီးသား ဖြစ်ပါသည်' };
// 	}

// 	const voteEntries = Object.entries(allocations).filter(
// 		([_, weight]) => weight > 0,
// 	);
// 	const totalUsedVotes = voteEntries.reduce(
// 		(sum, [_, weight]) => sum + weight,
// 		0,
// 	);

// 	if (totalUsedVotes === 0) {
// 		return { error: 'အနည်းဆုံး ၁ မဲ ပေးရပါမည်' };
// 	}

// 	if (totalUsedVotes > shareholder.share_count) {
// 		return {
// 			error: `သင်ပိုင်ဆိုင်သော ရှယ်ယာ (${shareholder.share_count}) မဲထက် ပိုပေး၍ မရပါ`,
// 		};
// 	}

// 	if (totalUsedVotes !== shareholder.share_count) {
// 		return {
// 			error: `သင်ပိုင်ဆိုင်သော မဲ (${shareholder.share_count}) မဲလုံးကို အပြည့်အဝ ပေးရပါမည်`,
// 		};
// 	}

// 	const rowsToInsert = voteEntries.map(([candidateId, weight]) => ({
// 		shareholder_id: shareholder.id,
// 		candidate_id: candidateId,
// 		vote_weight: weight,
// 	}));

// 	const { error: voteError } = await supabaseAdmin
// 		.from('votes')
// 		.insert(rowsToInsert);

// 	if (voteError) {
// 		return { error: 'မဲထည့်သွင်းရာတွင် အမှားအယွင်း ဖြစ်ပေါ်ပါသည်' };
// 	}

// 	await supabaseAdmin
// 		.from('shareholders')
// 		.update({ has_voted: true, voted_at: new Date().toISOString() })
// 		.eq('id', shareholder.id);

// 	revalidatePath(`/vote/${token}`);
// 	revalidatePath('/dashboard');
// 	return { success: true };
// }

export async function submitVotes(
	token: string,
	allocations: Record<string, number>,
) {
	const { data: shareholder, error: shError } = await supabaseAdmin
		.from('shareholders')
		.select('*')
		.eq('vote_token', token)
		.single();

	if (shError || !shareholder) {
		return { error: 'မဲပေးခွင့် Link မှားယွင်းနေပါသည်' };
	}

	if (shareholder.has_voted) {
		return { error: 'သင်သည် မဲပေးပြီးသား ဖြစ်ပါသည်' };
	}

	// အနုတ်ဂဏန်း သို့မဟုတ် ဒသမဂဏန်းများ ပါဝင်ခြင်း ရှိ/မရှိ စစ်ဆေးခြင်း
	for (const weight of Object.values(allocations)) {
		if (!Number.isInteger(weight) || weight < 0) {
			return { error: 'မဲအရေအတွက် မှားယွင်းနေပါသည်' };
		}
	}

	const voteEntries = Object.entries(allocations).filter(
		([_, weight]) => weight > 0,
	);
	const totalUsedVotes = voteEntries.reduce(
		(sum, [_, weight]) => sum + weight,
		0,
	);

	// ပိုင်ဆိုင်သော မဲအားလုံး အတိအကျ (အတိုးအလျှော့မရှိ) ပေးမှသာ လက်ခံမည်
	if (totalUsedVotes !== shareholder.share_count) {
		return {
			error: `သင်ပိုင်ဆိုင်သော မဲ (${shareholder.share_count}) မဲလုံးကို အပြည့်အဝ ပေးရပါမည်`,
		};
	}

	const rowsToInsert = voteEntries.map(([candidateId, weight]) => ({
		shareholder_id: shareholder.id,
		candidate_id: candidateId,
		vote_weight: weight,
	}));

	const { error: voteError } = await supabaseAdmin
		.from('votes')
		.insert(rowsToInsert);

	if (voteError) {
		return { error: 'မဲထည့်သွင်းရာတွင် အမှားအယွင်း ဖြစ်ပေါ်ပါသည်' };
	}

	await supabaseAdmin
		.from('shareholders')
		.update({ has_voted: true, voted_at: new Date().toISOString() })
		.eq('id', shareholder.id);

	revalidatePath(`/vote/${token}`);
	revalidatePath('/dashboard');
	return { success: true };
}
