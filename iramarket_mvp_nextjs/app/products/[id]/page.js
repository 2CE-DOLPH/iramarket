'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';
import Image from 'next/image';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id;
  
  const [mounted, setMounted] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkUser();
    fetchProduct();
  }, [productId]);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
    }
  };

  const fetchProduct = async () => {
    try {
      // Simulation de données produit (à remplacer avec votre BDD)
      const mockProducts = {
        1: {
          id: 1,
          title: 'iPhone 13 Pro',
          description: 'iPhone 13 Pro en excellent état, 128GB de stockage, couleur Graphite. Acheté il y a 8 mois, peu utilisé. Vendu avec boîte d\'origine, chargeur et écouteurs. Téléphone débloqué tous opérateurs, aucune rayure importante, batterie à 92% de sa capacité d\'origine.',
          price: 750,
          category: 'Électronique',
          condition: 'Excellent état',
          images: ['/placeholder-phone.jpg'],
          seller: {
            id: 'seller_1',
            name: 'Jean Dupont',
            avatar: '/placeholder-avatar.jpg',
            email: 'jean.dupont@email.com',
            phone: '06 12 34 56 78',
            rating: 4.8,
            member_since: '2023-01-15'
          },
          location: 'Paris, 75001',
          created_at: '2024-01-15',
          views: 245,
          likes: 18
        },
        2: {
          id: 2,
          title: 'Sac à main Louis Vuitton',
          description: 'Sac à main Louis Vuitton authentique, modèle Neverfull MM. Peau véritable, très peu utilisé (moins de 10 fois). Vendu avec certificat d\'authenticité, dust bag et facture d\'origine. Aucune trace d\'usure, parfait état.',
          price: 1200,
          category: 'Mode',
          condition: 'Comme neuf',
          images: ['/placeholder-bag.jpg'],
          seller: {
            id: 'seller_2',
            name: 'Marie Martin',
            avatar: '/placeholder-avatar.jpg',
            email: 'marie.martin@email.com',
            phone: '06 23 45 67 89',
            rating: 4.9,
            member_since: '2022-06-20'
          },
          location: 'Lyon, 69000',
          created_at: '2024-01-14',
          views: 189,
          likes: 23
        }
      };

      // Simuler un délai de chargement
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const productData = mockProducts[productId];
      if (productData) {
        setProduct(productData);
        // Vérifier si l'utilisateur connecté est le vendeur
        if (user && user.id === productData.seller.id) {
          setIsOwner(true);
        }
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération du produit:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleContactSeller = () => {
    if (!user) {
      router.push(`/auth/login?redirect=/products/${productId}?action=message`);
    } else {
      // Rediriger vers le chat avec le vendeur
      router.push(`/chat/${product.seller.id}?product=${productId}`);
    }
  };

  const handleEditProduct = () => {
    router.push(`/products/${productId}/edit`);
  };

  const handleDeleteProduct = async () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      // Logique de suppression à implémenter
      router.push('/products');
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
              className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition"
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
        {/* Navigation */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/products" className="hover:text-emerald-500 transition">
            Catalogue
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images du produit */}
          <div className="space-y-4">
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <span className="text-gray-400">Image principale</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-20 flex items-center justify-center cursor-pointer hover:opacity-75 transition">
                  <span className="text-xs text-gray-400">{i}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Informations du produit */}
          <div className="space-y-6">
            {/* En-tête produit */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
                <span className="text-gray-500 text-sm">
                  {product.condition}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
              <div className="text-3xl font-bold text-emerald-500 mb-4">
                {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Localisation */}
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

            {/* Statistiques */}
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {product.views} vues
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {product.likes} favoris
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              {!isOwner ? (
                <>
                  <button
                    onClick={handleContactSeller}
                    className="w-full bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition"
                  >
                    Contacter le vendeur
                  </button>
                  <button className="w-full border border-emerald-500 text-emerald-500 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition">
                    Ajouter aux favoris
                  </button>
                </>
              ) : (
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
              )}
            </div>

            {/* Informations vendeur */}
            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Vendeur</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                  <div>
                    <div className="font-semibold text-gray-900">{product.seller.name}</div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="text-yellow-500 mr-1">★</span>
                      {product.seller.rating} · Membre depuis {new Date(product.seller.member_since).getFullYear()}
                    </div>
                  </div>
                </div>
                {!isOwner && (
                  <button
                    onClick={handleContactSeller}
                    className="text-emerald-500 hover:text-emerald-600 transition"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation retour */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center text-emerald-500 hover:text-emerald-600 transition"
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
