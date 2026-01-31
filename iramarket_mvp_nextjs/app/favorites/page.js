'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function FavoritesPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setMounted(true);
    const checkUserAndFetchFavorites = async () => {
      try {
        const { data: { user: currentUser } } = await supabase.auth.getUser();
        if (!currentUser) {
          router.push('/auth/login?redirect=/favorites');
          return;
        }
        setUser(currentUser);
        
        // Fetch favorite products
        const { data, error } = await supabase
          .from('favorites')
          .select('products(*, profiles(first_name, last_name, avatar_url))')
          .eq('user_id', currentUser.id)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }
        
        // Extract the product data from each object
        const favoriteProducts = data.map(fav => fav.products).filter(Boolean);
        setFavorites(favoriteProducts);

      } catch (error) {
        console.error('Erreur lors de la récupération des favoris:', error);
      } finally {
        setLoading(false);
      }
    };

    checkUserAndFetchFavorites();
  }, [router]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Favoris</h1>
            <p className="text-gray-600">Chargement de vos produits favoris...</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (!user) {
     return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-600">Redirection...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Favoris</h1>
          <p className="text-gray-600">Retrouvez ici les produits que vous avez sauvegardés.</p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center bg-white rounded-lg shadow-sm p-12">
            <p className="text-gray-500 text-lg mb-4">Vous n'avez encore aucun produit en favori.</p>
            <Link
              href="/products"
              className="bg-iramarket-green text-white px-6 py-3 rounded-lg hover:bg-iramarket-green-dark transition"
            >
              Découvrir des produits
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="relative">
                  <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                     {product.image_urls && product.image_urls.length > 0 ? (
                        <img src={product.image_urls[0]} alt={product.title} className="h-full w-full object-cover rounded-t-lg" />
                      ) : (
                        <span className="text-gray-400">Pas d'image</span>
                      )}
                  </div>
                  {product.category && (
                    <span className="absolute top-2 left-2 bg-iramarket-green text-white px-2 py-1 rounded text-xs">
                      {product.category}
                    </span>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 truncate">{product.title}</h3>
                  
                  <div className="text-2xl font-bold text-iramarket-green mb-3">
                    {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gray-300 rounded-full mr-2">
                      {product.profiles?.avatar_url && <img src={product.profiles.avatar_url} alt={(`${product.profiles.first_name || ''} ${product.profiles.last_name || ''}`).trim()} className="w-full h-full rounded-full object-cover"/>}
                    </div>
                    <span className="text-sm text-gray-600">{(`${product.profiles.first_name || ''} ${product.profiles.last_name || ''}`).trim() || 'Vendeur inconnu'}</span>
                  </div>
                  
                  <Link
                    href={`/products/${product.id}`}
                    className="w-full block text-center bg-iramarket-green text-white py-2 px-4 rounded-lg hover:bg-iramarket-green-dark transition"
                  >
                    Voir détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
