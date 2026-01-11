'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkUser();
  }, []);

  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login?redirect=/dashboard');
        return;
      }
      setUser(user);
      fetchUserData(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
      router.push('/auth/login?redirect=/dashboard');
    }
  };

  const fetchUserData = async (currentUser) => {
    try {
      // Simulation des données produits du vendeur
      const mockProducts = [
        {
          id: 1,
          title: 'iPhone 13 Pro',
          description: 'iPhone en excellent état, 128GB, couleur Graphite',
          price: 750,
          category: 'Électronique',
          images: ['/placeholder-phone.jpg'],
          status: 'active',
          views: 245,
          likes: 18,
          created_at: '2024-01-15',
          messages_count: 3
        },
        {
          id: 2,
          title: 'MacBook Air M2',
          description: 'MacBook Air 2022, 256GB SSD, 8GB RAM',
          price: 950,
          category: 'Électronique',
          images: ['/placeholder-laptop.jpg'],
          status: 'active',
          views: 156,
          likes: 12,
          created_at: '2024-01-12',
          messages_count: 1
        },
        {
          id: 3,
          title: 'PlayStation 5',
          description: 'PS5 avec 2 manettes, jeux inclus',
          price: 550,
          category: 'Gaming',
          images: ['/placeholder-ps5.jpg'],
          status: 'sold',
          views: 423,
          likes: 34,
          created_at: '2024-01-10',
          messages_count: 0
        }
      ];

      // Simulation des messages
      const mockMessages = [
        {
          id: 1,
          product_id: 1,
          product_title: 'iPhone 13 Pro',
          sender_name: 'Alice Martin',
          sender_avatar: '/placeholder-avatar.jpg',
          message: 'Bonjour, est-ce que le téléphone est toujours disponible ?',
          timestamp: '2024-01-16T10:30:00Z',
          read: false
        },
        {
          id: 2,
          product_id: 1,
          product_title: 'iPhone 13 Pro',
          sender_name: 'Bob Dupont',
          sender_avatar: '/placeholder-avatar.jpg',
          message: 'Pouvez-vous me donner plus de détails sur l\'état de la batterie ?',
          timestamp: '2024-01-16T09:15:00Z',
          read: true
        },
        {
          id: 3,
          product_id: 2,
          product_title: 'MacBook Air M2',
          sender_name: 'Claire Bernard',
          sender_avatar: '/placeholder-avatar.jpg',
          message: 'Bonjour, je suis intéressée par le MacBook. Est-il possible de le voir ?',
          timestamp: '2024-01-15T16:45:00Z',
          read: false
        }
      ];

      // Simuler un délai de chargement
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProducts(mockProducts);
      setMessages(mockMessages);
    } catch (error) {
      console.error('Erreur lors de la récupération des données:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      try {
        // Simulation de la suppression
        setProducts(prev => prev.filter(p => p.id !== productId));
        console.log('Produit supprimé:', productId);
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const handleMarkAsSold = async (productId) => {
    try {
      // Simulation du marquage comme vendu
      setProducts(prev => prev.map(p => 
        p.id === productId ? { ...p, status: 'sold' } : p
      ));
      console.log('Produit marqué comme vendu:', productId);
    } catch (error) {
      console.error('Erreur lors du marquage:', error);
    }
  };

  const handleMarkMessageAsRead = async (messageId) => {
    try {
      setMessages(prev => prev.map(m => 
        m.id === messageId ? { ...m, read: true } : m
      ));
    } catch (error) {
      console.error('Erreur lors du marquage du message:', error);
    }
  };

  const unreadMessagesCount = messages.filter(m => !m.read).length;
  const activeProductsCount = products.filter(p => p.status === 'active').length;
  const soldProductsCount = products.filter(p => p.status === 'sold').length;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <p className="text-gray-600">Redirection en cours...</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-200 h-24 rounded-lg"></div>
              <div className="bg-gray-200 h-24 rounded-lg"></div>
              <div className="bg-gray-200 h-24 rounded-lg"></div>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-200 h-32 rounded-lg"></div>
              <div className="bg-gray-200 h-32 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h1>
          <p className="text-gray-600">
            Bienvenue, {user.user_metadata?.first_name || user.email?.split('@')[0]} !
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Annonces actives</p>
                <p className="text-2xl font-bold text-gray-900">{activeProductsCount}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Produits vendus</p>
                <p className="text-2xl font-bold text-gray-900">{soldProductsCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Messages non lus</p>
                <p className="text-2xl font-bold text-gray-900">{unreadMessagesCount}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Onglets */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('products')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'products'
                    ? 'border-emerald-500 text-emerald-500'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Mes annonces ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`py-4 px-1 border-b-2 font-medium text-sm relative ${
                  activeTab === 'messages'
                    ? 'border-emerald-500 text-emerald-500'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Messages
                {unreadMessagesCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {unreadMessagesCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Onglet Produits */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                {products.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">Vous n'avez pas encore d'annonces</p>
                    <Link
                      href="/sell/new"
                      className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition"
                    >
                      Publier une annonce
                    </Link>
                  </div>
                ) : (
                  products.map(product => (
                    <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            <span className="text-gray-400">Img</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{product.title}</h3>
                            <p className="text-emerald-500 font-bold">
                              {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                              <span>{product.views} vues</span>
                              <span>{product.likes} favoris</span>
                              <span>{product.messages_count} messages</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.status === 'active' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {product.status === 'active' ? 'Actif' : 'Vendu'}
                          </span>
                          
                          <Link
                            href={`/products/${product.id}`}
                            className="text-blue-500 hover:text-blue-600 transition"
                            title="Voir"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </Link>
                          
                          <Link
                            href={`/products/${product.id}/edit`}
                            className="text-emerald-500 hover:text-emerald-600 transition"
                            title="Modifier"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </Link>
                          
                          {product.status === 'active' && (
                            <button
                              onClick={() => handleMarkAsSold(product.id)}
                              className="text-blue-500 hover:text-blue-600 transition"
                              title="Marquer comme vendu"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </button>
                          )}
                          
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-500 hover:text-red-600 transition"
                            title="Supprimer"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Onglet Messages */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">Vous n'avez reçu aucun message</p>
                  </div>
                ) : (
                  messages.map(message => (
                    <div
                      key={message.id}
                      className={`border rounded-lg p-4 hover:shadow-md transition cursor-pointer ${
                        !message.read ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200'
                      }`}
                      onClick={() => handleMarkMessageAsRead(message.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="font-semibold text-gray-900">{message.sender_name}</p>
                              {!message.read && (
                                <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">Nouveau</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">concernant : {message.product_title}</p>
                            <p className="text-gray-700 mt-1">{message.message}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            {new Date(message.timestamp).toLocaleDateString('fr-FR')}
                          </p>
                          <Link
                            href={`/chat/${message.sender_name}?product=${message.product_id}`}
                            className="text-emerald-500 hover:text-emerald-600 transition text-sm font-medium"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Répondre
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actions rapides */}
        <div className="mt-8 flex justify-center space-x-4">
          <Link
            href="/sell/new"
            className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition"
          >
            Publier une nouvelle annonce
          </Link>
          <Link
            href="/"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
