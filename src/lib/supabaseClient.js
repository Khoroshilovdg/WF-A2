import { createClient } from '@supabase/supabase-js'; //Import function 'createClient' from Supabase library (@supabase/supabase-js) to create connection to database.

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL; // variable for address of project in Supabase
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY; //

export const supabase = createClient(supabaseUrl, supabaseAnonKey); // export of created supabase object through which queries to the database will be executed