import { supabase } from './supabase';
import { CREDITS_PER_GAME } from '@/types/payment';

export async function checkAndDeductCredits(userId: string): Promise<boolean> {
  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('credits')
      .eq('id', userId)
      .single();

    if (error) throw error;
    if (!profile || profile.credits < CREDITS_PER_GAME) {
      return false;
    }

    const { error: updateError } = await supabase
      .from('profiles')
      .update({ credits: profile.credits - CREDITS_PER_GAME })
      .eq('id', userId);

    if (updateError) throw updateError;
    return true;
  } catch (error) {
    console.error('Error checking/deducting credits:', error);
    return false;
  }
}
