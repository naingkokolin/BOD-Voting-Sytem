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
		// redirect('/dashboard');
		return { success: true };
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
	const election = await getElectionStatus();
	if (election.status === 'not_started') {
		return {
			error: 'မဲပေးခြင်း မစတင်ရသေးပါ။ Admin မှ စတင်သည်အထိ စောင့်ဆိုင်းပေးပါ။',
		};
	}
	if (election.status === 'stopped') {
		return { error: 'မဲပေးချိန် ပြီးဆုံးသွားပြီ ဖြစ်ပါသည်။' };
	}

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

//////////

// ၆။ လက်ရှိ ရွေးကောက်ပွဲ အခြေအနေ စစ်ဆေးခြင်း (Timer ကုန်သွားရင် အလိုအလျောက် Stopped ပြောင်းပေးမည်)
export async function getElectionStatus() {
	try {
		const { data: settings, error } = await supabaseAdmin
			.from('election_settings')
			.select('*')
			.eq('id', 1)
			.single();

		if (error || !settings) {
			return {
				status: 'not_started' as const,
				stop_mode: 'manual' as const,
				end_time: null,
			};
		}

		if (
			settings.status === 'active' &&
			settings.stop_mode === 'timer' &&
			settings.end_time
		) {
			const now = new Date();
			const endTime = new Date(settings.end_time);
			if (now >= endTime) {
				await supabaseAdmin
					.from('election_settings')
					.update({ status: 'stopped', updated_at: now.toISOString() })
					.eq('id', 1);

				return { ...settings, status: 'stopped' as const };
			}
		}

		return settings;
	} catch (err) {
		console.error('Election status error:', err);
		return {
			status: 'not_started' as const,
			stop_mode: 'manual' as const,
			end_time: null,
		};
	}
}

// ၇။ Admin မှ မဲပေးခြင်း စတင်ခြင်း (Manual သို့မဟုတ် Timer)
export async function startVoting(
	stopMode: 'manual' | 'timer',
	durationMinutes?: number,
) {
	const cookieStore = await cookies();
	if (cookieStore.get('admin_session')?.value !== 'authenticated') {
		return { error: 'Admin ဝင်ခွင့် မရှိပါ' };
	}

	const now = new Date();
	let endTime: string | null = null;

	if (stopMode === 'timer') {
		if (!durationMinutes || durationMinutes <= 0) {
			return { error: 'မိနစ် အရေအတွက် မှန်ကန်စွာ ထည့်ပါ' };
		}
		const end = new Date(now.getTime() + durationMinutes * 60 * 1000);
		endTime = end.toISOString();
	}

	await supabaseAdmin
		.from('election_settings')
		.update({
			status: 'active',
			stop_mode: stopMode,
			started_at: now.toISOString(), // စတင်သည့် အချိန်ကို မှတ်သားမည်
			end_time: endTime,
			updated_at: now.toISOString(),
		})
		.eq('id', 1);

	revalidatePath('/dashboard');
	revalidatePath('/dashboard/report');
	return { success: true };
}

// ၈။ Admin မှ မဲပေးခြင်းကို ရပ်တန့်ခြင်း (Manual Stop)
export async function stopVoting() {
	const cookieStore = await cookies();
	if (cookieStore.get('admin_session')?.value !== 'authenticated') {
		return { error: 'Admin ဝင်ခွင့် မရှိပါ' };
	}

	await supabaseAdmin
		.from('election_settings')
		.update({
			status: 'stopped',
			updated_at: new Date().toISOString(),
		})
		.eq('id', 1);

	revalidatePath('/dashboard');
	return { success: true };
}

// ၉။ Admin မှ ရွေးကောက်ပွဲ အခြေအနေကို "မစတင်ရသေးပါ" သို့ ပြန်လည်သတ်မှတ်ခြင်း (Reset)
export async function resetVotingStatus() {
	const cookieStore = await cookies();
	if (cookieStore.get('admin_session')?.value !== 'authenticated') {
		return { error: 'Admin ဝင်ခွင့် မရှိပါ' };
	}

	await supabaseAdmin
		.from('election_settings')
		.update({
			status: 'not_started',
			end_time: null,
			updated_at: new Date().toISOString(),
		})
		.eq('id', 1);

	revalidatePath('/dashboard');
	return { success: true };
}
