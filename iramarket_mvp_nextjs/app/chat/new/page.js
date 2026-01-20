'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function NewChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState('Initialisation de la conversation...');
  const [error, setError] = useState(null);

  useEffect(() => {
    const findOrCreateConversation = async () => {
      const productId = searchParams.get('productId');
      const sellerId = searchParams.get('sellerId');

      if (!productId || !sellerId) {
        setError('Informations manquantes pour démarrer une conversation.');
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push(`/auth/login?redirect=/products/${productId}`);
        return;
      }

      if (user.id === sellerId) {
        setError('Vous ne pouvez pas démarrer une conversation avec vous-même.');
        router.push(`/products/${productId}`);
        return;
      }

      setStatus('Recherche d\'une conversation existante...');
      
      // 1. Check if a conversation already exists
      const { data: existingConv, error: existingConvError } = await supabase
        .from('conversations')
        .select('id')
        .eq('product_id', productId)
        .eq('buyer_id', user.id)
        .single();

      if (existingConv) {
        setStatus('Conversation trouvée, redirection...');
        router.push(`/chat/${existingConv.id}`);
        return;
      }

      if (existingConvError && existingConvError.code !== 'PGRST116') { // PGRST116: no rows found
        setError(`Erreur lors de la recherche de conversation: ${existingConvError.message}`);
        return;
      }

      // 2. If not, create a new one
      setStatus('Création d\'une nouvelle conversation...');
      const { data: newConv, error: newConvError } = await supabase
        .from('conversations')
        .insert({
          product_id: productId,
          buyer_id: user.id,
          seller_id: sellerId,
        })
        .select()
        .single();

      if (newConvError) {
        setError(`Erreur lors de la création de la conversation: ${newConvError.message}`);
        return;
      }

      if (newConv) {
        setStatus('Conversation créée, redirection...');
        router.push(`/chat/${newConv.id}`);
      }
    };

    findOrCreateConversation();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        {error ? (
          <div>
            <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
            <p className="text-gray-700">{error}</p>
            <Link href="/" className="mt-6 inline-block bg-iramarket-green text-white px-6 py-3 rounded-lg">
              Retour à l\'accueil
            </Link>
          </div>
        ) : (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{status}</h1>
            <p className="text-gray-600">Veuillez patienter...</p>
          </div>
        )}
      </div>
    </div>
  );
}
