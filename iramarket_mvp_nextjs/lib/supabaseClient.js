//Permet de faire le lien avec la base de données Supabase

import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://xnazlrqxxuzbmrjvelwk.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhuYXpscnF4eHV6Ym1yanZlbHdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1MDk2MjQsImV4cCI6MjA4MjA4NTYyNH0.ScsgW2qq-ICB_aMvM4Q-WKD8_5ff9pgPEvm4tED2uJ8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey);