import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bvnwdyiunzmsaryoxfgt.supabase.co'
const supabaseAnonKey = 'sb_publishable_NjX1Q9IVW-EjZ_mNQxxaEQ_da8xZvdP'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)