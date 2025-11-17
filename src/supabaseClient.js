import { createClient } from '@supabase/supabase-js'

// INSTRUÇÕES: Após criar seu projeto no Supabase:
// 1. Acesse https://supabase.com/dashboard
// 2. Vá em Settings > API
// 3. Copie a "Project URL" e a "anon/public key"
// 4. Cole os valores abaixo

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'SUA_URL_AQUI'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'SUA_CHAVE_AQUI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
