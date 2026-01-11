'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';
import Image from 'next/image';

export default function ProductsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setMounted(true);
    checkUser();
    fetchProducts();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      // Simulation de données produits (à remplacer avec votre BDD)
      const mockProducts = [
        {
          id: 1,
          title: 'iPhone 13 Pro',
          description: 'iPhone en excellent état, 128GB, couleur Graphite',
          price: 750,
          category: 'Électronique',
          images: ['/placeholder-phone.jpg'],
          seller: {
            name: 'Jean Dupont',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-15'
        },
        {
          id: 2,
          title: 'Sac à main Louis Vuitton',
          description: 'Sac authentique, peu utilisé, avec certificat',
          price: 1200,
          category: 'Mode',
          images: ['/placeholder-bag.jpg'],
          seller: {
            name: 'Marie Martin',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-14'
        },
        {
          id: 3,
          title: 'PlayStation 5',
          description: 'PS5 avec 2 manettes, jeux inclus',
          price: 550,
          category: 'Gaming',
          images: ['/placeholder-ps5.jpg'],
          seller: {
            name: 'Thomas Bernard',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-13'
        },
        {
          id: 4,
          title: 'MacBook Air M2',
          description: 'MacBook Air 2022, 256GB SSD, 8GB RAM',
          price: 950,
          category: 'Électronique',
          images: ['/placeholder-laptop.jpg'],
          seller: {
            name: 'Sophie Petit',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-12'
        },
        {
          id: 5,
          title: 'Montre Rolex Submariner',
          description: 'Montre de luxe, avec boîte et papiers',
          price: 8500,
          category: 'Luxe',
          images: ['/placeholder-watch.jpg'],
          seller: {
            name: 'Pierre Dubois',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-11'
        },
        {
          id: 6,
          title: 'Vélo électrique Trek',
          description: 'Vélo électrique, 50km autonomie, excellent état',
          price: 1200,
          category: 'Sport',
          images: ['/placeholder-bike.jpg'],
          seller: {
            name: 'Lucas Moreau',
            avatar: '/placeholder-avatar.jpg'
          },
          created_at: '2024-01-10'
        }
      ];
      
      setProducts(mockProducts);
    } catch (error) {
      console.error('Erreur lors de la récupération des produits:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'Électronique', 'Mode', 'Gaming', 'Luxe', 'Sport'];

  const handleMessageClick = (productId) => {
    if (!user) {
      router.push(`/auth/login?redirect=/products/${productId}`);
    } else {
      // Rediriger vers la page de produit avec action message
      router.push(`/products/${productId}?action=message`);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Catalogue des produits</h1>
          <p className="text-gray-600">Découvrez tous les produits disponibles sur Iramarket</p>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Barre de recherche */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none"
              />
            </div>
            
            {/* Filtre par catégorie */}
            <div className="md:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'Toutes les catégories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grille des produits */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm p-4 animate-pulse">
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
            <p className="text-gray-400 mt-2">Essayez de modifier vos filtres de recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                {/* Image du produit */}
                <div className="relative">
                  <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                    <span className="text-gray-400">Image</span>
                  </div>
                  <span className="absolute top-2 left-2 bg-emerald-500 text-white px-2 py-1 rounded text-xs">
                    {product.category}
                  </span>
                </div>
                
                {/* Informations du produit */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  
                  {/* Prix */}
                  <div className="text-2xl font-bold text-emerald-500 mb-3">
                    {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </div>
                  
                  {/* Vendeur */}
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gray-300 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">{product.seller.name}</span>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 bg-emerald-500 text-white py-2 px-4 rounded-lg text-center hover:bg-emerald-600 transition"
                    >
                      Voir détails
                    </Link>
                    <button
                      onClick={() => handleMessageClick(product.id)}
                      className="flex-1 border border-emerald-500 text-emerald-500 py-2 px-4 rounded-lg hover:bg-emerald-50 transition"
                    >
                      Contacter
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
