import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const authConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = authConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.');
  return supabase;
}

export async function currentSession() {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function watchAuth(callback) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((event, session) => callback(session, event));
  return () => data.subscription.unsubscribe();
}

export async function signIn(email, password) {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signInWithGoogle() {
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  const { data, error } = await requireClient().auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo }
  });
  if (error) throw error;
  return data;
}

export async function signUp(email, password, displayName) {
  const { data, error } = await requireClient().auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName.trim() } }
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  // A local sign-out still works when the server-side refresh token has
  // expired or has already been revoked.
  const { error } = await requireClient().auth.signOut({ scope: 'local' });
  if (error) throw error;
}

export async function loadUserData(userId) {
  const client = requireClient();
  const [profileResult, savedResult, completedResult] = await Promise.all([
    // Reading the user's row also works before the optional catalog_year migration.
    client.from('profiles').select('*').eq('id', userId).maybeSingle(),
    client.from('saved_courses').select('course_code').eq('user_id', userId),
    client.from('completed_courses').select('course_code').eq('user_id', userId).order('course_code')
  ]);
  const error = profileResult.error || savedResult.error || completedResult.error;
  if (error) throw error;
  return {
    profile: profileResult.data || { display_name: '', major: '', class_year: null },
    savedCourses: (savedResult.data || []).map(({ course_code }) => course_code),
    completedCourses: (completedResult.data || []).map(({ course_code }) => course_code)
  };
}

export async function setCourseSaved(userId, courseCode, saved) {
  const query = saved
    ? requireClient().from('saved_courses').upsert({ user_id: userId, course_code: courseCode })
    : requireClient().from('saved_courses').delete().eq('user_id', userId).eq('course_code', courseCode);
  const { error } = await query;
  if (error) throw error;
}

export async function importSavedCourses(userId, courseCodes) {
  if (!courseCodes.length) return;
  const rows = courseCodes.map((courseCode) => ({ user_id: userId, course_code: courseCode }));
  const { error } = await requireClient().from('saved_courses').upsert(rows);
  if (error) throw error;
}

export async function saveProfile(userId, profile, completedCourses) {
  const client = requireClient();
  const { error: profileError } = await client.from('profiles').upsert({
    id: userId,
    display_name: profile.display_name,
    major: profile.major,
    class_year: profile.class_year,
    ...(Object.hasOwn(profile, 'catalog_year') ? { catalog_year: profile.catalog_year } : {}),
    updated_at: new Date().toISOString()
  }, { onConflict: 'id' });
  if (profileError) throw profileError;

  const { data: existingRows, error: loadError } = await client
    .from('completed_courses')
    .select('course_code')
    .eq('user_id', userId);
  if (loadError) throw loadError;
  const existingCourses = new Set((existingRows || []).map(({ course_code }) => course_code));
  const desiredCourses = new Set(completedCourses);
  const coursesToAdd = completedCourses.filter(courseCode => !existingCourses.has(courseCode));
  const coursesToRemove = [...existingCourses].filter(courseCode => !desiredCourses.has(courseCode));

  if (coursesToAdd.length) {
    const rows = coursesToAdd.map((courseCode) => ({ user_id: userId, course_code: courseCode }));
    const { error: insertError } = await client.from('completed_courses').insert(rows);
    if (insertError) throw insertError;
  }
  if (coursesToRemove.length) {
    const { error: deleteError } = await client
      .from('completed_courses')
      .delete()
      .eq('user_id', userId)
      .in('course_code', coursesToRemove);
    if (deleteError) throw deleteError;
  }
}

export async function submitMajorRequest(request) {
  const { error } = await requireClient()
    .from('major_requests')
    .insert({
      user_id: request.userId || null,
      major_name: request.majorName.trim(),
      college: request.college?.trim() || null,
      comments: request.comments?.trim() || null
    });
  if (error) throw error;
  return true;
}

export async function submitBugReport(report) {
  const { error } = await requireClient()
    .from('bug_reports')
    .insert({
      user_id: report.userId || null,
      summary: report.summary.trim(),
      location: report.location?.trim() || null,
      details: report.details.trim()
    });
  if (error) throw error;
  return true;
}
