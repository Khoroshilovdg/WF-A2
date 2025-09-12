// src/api/auth-signout/+server.js
import { supabase } from '../../lib/supabaseClient';

export async function POST() {
  await supabase.auth.signOut();
  return new Response(null, {
    status: 302,
    headers: { Location: '/' },
  });
}