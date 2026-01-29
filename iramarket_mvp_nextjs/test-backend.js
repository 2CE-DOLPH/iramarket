console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Définie' : 'Non définie');
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Définie' : 'Non définie');

const { createClient } = require('@supabase/supabase-js');

// Test de connexion Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.log('❌ Variables Supabase non configurées');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log('🔍 Test de connexion à Supabase...');

// Test simple de connexion
supabase.from('_test_connection').select('*').limit(1)
  .then(() => {
    console.log('✅ Connexion Supabase établie avec succès');
  })
  .catch(error => {
    if (error.message.includes('relation "_test_connection" does not exist')) {
      console.log('✅ Connexion Supabase établie (table de test inexistante - normal)');
    } else {
      console.log('❌ Erreur de connexion:', error.message);
    }
  });
