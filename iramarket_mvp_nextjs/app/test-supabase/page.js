'use client';

import { supabase } from '../../lib/supabaseClient';

export default function TestSupabase() {
  const testConnection = async () => {
    const { data, error } = await supabase.from('table_produits').select('*');
    if (error) {
      console.error('Erreur supabase:', error);
    } else {
      console.log('Données récupérées avec succès:', data);
    }
  };

  return (
    <div>
        <h1>Test de la connexion Supabase</h1>
      <button onClick={testConnection} style = {{padding: '8px 16px', backgroundColor: '#0070f3' , color: 'white' , border: 'none', borderRadius: '4px' , cursor: 'pointer' ,}}>Tester la connexion </button>
    </div>
  );
}