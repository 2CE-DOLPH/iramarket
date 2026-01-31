'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id;
  
  const [mounted, setMounted] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);

  const fetchProduct = useCallback(async (currentUser) => {
    setLoading(true);
    try {
      const { data: productData, error } = await supabase
        .from('products')
        .select('*, profiles(first_name, last_name, avatar_url, created_at)')
        .eq('id', productId)
        .single();

      if (error) {
        throw error;
      }
      
      if (productData) {
        setProduct(productData);
        if (currentUser && currentUser.id === productData.seller_id) {
          setIsOwner(true);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la récupération du produit:', error);
      setProduct(null); // Ensure no stale data is shown
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    setMounted(true);
    const checkUserAndFetchData = async () => {
      let currentUser = null;
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        currentUser = user;
      } catch (error) {
        console.error("Erreur lors de la vérification de l'utilisateur:", error);
      }
      
      await fetchProduct(currentUser);

      // Check if the product is a favorite
      if (currentUser && productId) {
        const { data, error } = await supabase
          .from('favorites')
          .select('id')
          .eq('user_id', currentUser.id)
          .eq('product_id', productId)
          .single();
        
        if (error && error.code !== 'PGRST116') { // PGRST116: 'No rows found'
          console.error("Erreur lors de la vérification des favoris:", error);
        }
        
        setIsFavorite(!!data);
      }
    };
    checkUserAndFetchData();
  }, [fetchProduct, productId]);


  const handleToggleFavorite = async () => {
    if (!user) {
      router.push(`/auth/login?redirect=/products/${productId}`);
      return;
    }

    setIsTogglingFavorite(true);

    if (isFavorite) {
      // Remove from favorites
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
      
      if (error) {
        console.error("Erreur lors de la suppression du favori:", error);
        alert("Impossible de retirer le produit des favoris.");
      } else {
        setIsFavorite(false);
      }
    } else {
      // Add to favorites
      const { error } = await supabase
        .from('favorites')
        .insert({ user_id: user.id, product_id: productId });

      if (error) {
        console.error("Erreur lors de l'ajout aux favoris:", error);
        alert("Impossible d'ajouter le produit aux favoris.");
      } else {
        setIsFavorite(true);
      }
    }

    setIsTogglingFavorite(false);
  };

  const handleContactSeller = () => {
    if (!user) {
      router.push(`/auth/login?redirect=/products/${productId}`);
    } else if (product && product.seller_id) {
      // For now, we will use a placeholder for conversation ID. 
      // A real implementation would first check for an existing conversation or create a new one.
      // We pass seller_id and product_id to the chat page to handle this logic.
      router.push(`/chat/new?sellerId=${product.seller_id}&productId=${product.id}`);
    }
  };

  const handleEditProduct = () => {
    router.push(`/sell/edit/${productId}`);
  };

  const handleDeleteProduct = async () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      try {
        const { error } = await supabase.from('products').delete().eq('id', productId);
        if (error) throw error;
        alert('Annonce supprimée avec succès !');
        router.push('/dashboard');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Une erreur est survenue lors de la suppression.');
      }
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="bg-gray-200 h-96 rounded-lg mb-8"></div>
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h1>
            <p className="text-gray-600 mb-8">Ce produit n'existe pas ou a été supprimé.</p>
            <Link
              href="/products"
              className="bg-iramarket-green text-white px-6 py-3 rounded-lg hover:bg-iramarket-green-dark transition"
            >
              Retour au catalogue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/products" className="hover:text-iramarket-green transition">
            Catalogue
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images du produit */}
          <div className="space-y-4">
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              {product.image_urls && product.image_urls.length > 0 ? (
                <img src={product.image_urls[0]} alt={product.title} className="h-full w-full object-cover rounded-lg"/>
              ) : (
                <span className="text-gray-400">Pas d'image</span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.image_urls?.slice(0, 4).map((url, i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-20 flex items-center justify-center cursor-pointer hover:opacity-75 transition">
                  <img src={url} alt={`${product.title} ${i+1}`} className="h-full w-full object-cover rounded-lg"/>
                </div>
              ))}
            </div>
          </div>

          {/* Informations du produit */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-iramarket-green-light/30 text-iramarket-green-dark px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
                <span className="text-gray-500 text-sm">
                  {product.condition}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
              <div className="text-3xl font-bold text-iramarket-green mb-4">
                {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {product.location && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Localisation</h2>
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {product.location}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-4 border-t">
              {isOwner ? (
                <>
                  <button
                    onClick={handleEditProduct}
                    className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
                  >
                    Modifier l'annonce
                  </button>
                  <button
                    onClick={handleDeleteProduct}
                    className="w-full border border-red-500 text-red-500 py-3 rounded-lg font-semibold hover:bg-red-50 transition"
                  >
                    Supprimer l'annonce
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleContactSeller}
                    className="w-full bg-iramarket-green text-white py-3 rounded-lg font-semibold hover:bg-iramarket-green-dark transition"
                  >
                    Contacter le vendeur
                  </button>
                  <button 
                    onClick={handleToggleFavorite}
                    disabled={isTogglingFavorite}
                    className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <svg className={`w-5 h-5 ${isFavorite ? 'text-red-500' : 'text-gray-400'}`} fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 016.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"></path>
                    </svg>
                    {isTogglingFavorite 
                      ? 'Chargement...' 
                      : isFavorite 
                        ? 'Retirer des favoris' 
                        : 'Ajouter aux favoris'}
                  </button>
                </>
              )}
            </div>

            {product.profiles && (
              <div className="border-t pt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Vendeur</h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-300 rounded-full">
                      {product.profiles.avatar_url && <img src={product.profiles.avatar_url} alt={(`${product.profiles.first_name || ''} ${product.profiles.last_name || ''}`).trim()} className="w-full h-full rounded-full object-cover"/>}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{(`${product.profiles.first_name || ''} ${product.profiles.last_name || ''}`).trim() || 'Vendeur'}</div>
                      <div className="text-sm text-gray-600">
                        Membre depuis le {new Date(product.profiles.created_at).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                  </div>
                  {!isOwner && (
                    <button
                      onClick={handleContactSeller}
                      className="text-iramarket-green hover:text-iramarket-green-dark transition"
                      aria-label="Contacter le vendeur"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center text-iramarket-green hover:text-iramarket-green-dark transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour au catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
