'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const conversationId = params.conversationId;
  const productId = searchParams.get('product');
  
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  
  const [conversation, setConversation] = useState(null);
  const [product, setProduct] = useState(null);
  const [otherUser, setOtherUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    checkUser();
    if (conversationId) {
      fetchConversation();
    }
  }, [conversationId, productId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login?redirect=/chat/' + conversationId + (productId ? '?product=' + productId : ''));
        return;
      }
      setUser(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
      router.push('/auth/login?redirect=/chat/' + conversationId);
    }
  };

  const fetchConversation = async () => {
    try {
      // Simulation des données de conversation
      const mockConversations = {
        'Alice Martin': {
          id: 'conv_1',
          participant1: { id: 'user_1', name: 'Alice Martin', avatar: '/placeholder-avatar.jpg' },
          participant2: { id: 'user_2', name: 'Jean Dupont', avatar: '/placeholder-avatar.jpg' },
          product_id: '1',
          created_at: '2024-01-16T10:30:00Z'
        },
        'Bob Dupont': {
          id: 'conv_2',
          participant1: { id: 'user_3', name: 'Bob Dupont', avatar: '/placeholder-avatar.jpg' },
          participant2: { id: 'user_2', name: 'Jean Dupont', avatar: '/placeholder-avatar.jpg' },
          product_id: '1',
          created_at: '2024-01-16T09:15:00Z'
        }
      };

      const mockProducts = {
        '1': {
          id: 1,
          title: 'iPhone 13 Pro',
          price: 750,
          images: ['/placeholder-phone.jpg']
        },
        '2': {
          id: 2,
          title: 'MacBook Air M2',
          price: 950,
          images: ['/placeholder-laptop.jpg']
        }
      };

      const mockMessages = {
        'conv_1': [
          {
            id: 1,
            sender_id: 'user_1',
            sender_name: 'Alice Martin',
            content: 'Bonjour, est-ce que le téléphone est toujours disponible ?',
            timestamp: '2024-01-16T10:30:00Z',
            read: true
          },
          {
            id: 2,
            sender_id: 'user_2',
            sender_name: 'Jean Dupont',
            content: 'Bonjour Alice ! Oui, il est toujours disponible. Intéressée ?',
            timestamp: '2024-01-16T10:35:00Z',
            read: true
          },
          {
            id: 3,
            sender_id: 'user_1',
            sender_name: 'Alice Martin',
            content: 'Oui, quel est l\'état exact de la batterie ?',
            timestamp: '2024-01-16T10:40:00Z',
            read: false
          }
        ],
        'conv_2': [
          {
            id: 1,
            sender_id: 'user_3',
            sender_name: 'Bob Dupont',
            content: 'Pouvez-vous me donner plus de détails sur l\'état de la batterie ?',
            timestamp: '2024-01-16T09:15:00Z',
            read: true
          },
          {
            id: 2,
            sender_id: 'user_2',
            sender_name: 'Jean Dupont',
            content: 'Bonjour Bob ! La batterie est à 92% de sa capacité d\'origine, très bon état.',
            timestamp: '2024-01-16T09:20:00Z',
            read: true
          }
        ]
      };

      // Simuler un délai de chargement
      await new Promise(resolve => setTimeout(resolve, 500));

      const convData = mockConversations[conversationId];
      if (convData) {
        setConversation(convData);
        
        // Déterminer l'autre utilisateur
        const otherParticipant = convData.participant1.id === user?.id 
          ? convData.participant2 
          : convData.participant1;
        setOtherUser(otherParticipant);
        
        // Récupérer le produit
        const productData = mockProducts[convData.product_id];
        setProduct(productData);
        
        // Récupérer les messages
        const convMessages = mockMessages[convData.id] || [];
        setMessages(convMessages);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de la conversation:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    setSending(true);
    const messageContent = newMessage.trim();
    setNewMessage('');

    try {
      // Simulation d'envoi de message
      const newMsg = {
        id: Date.now(),
        sender_id: user.id,
        sender_name: user.user_metadata?.first_name || user.email?.split('@')[0],
        content: messageContent,
        timestamp: new Date().toISOString(),
        read: false
      };

      // Simuler un délai d'envoi
      await new Promise(resolve => setTimeout(resolve, 500));

      setMessages(prev => [...prev, newMsg]);
      console.log('Message envoyé:', newMsg);
      
      // Focus sur l'input après envoi
      inputRef.current?.focus();
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Aujourd\'hui';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hier';
    } else {
      return date.toLocaleDateString('fr-FR');
    }
  };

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
        <div className="max-w-4xl mx-auto px-4 py-8">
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
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-sm h-96 animate-pulse">
            <div className="h-16 bg-gray-200 rounded-t-lg"></div>
            <div className="p-4 space-y-4">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!conversation || !otherUser) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Conversation non trouvée</h1>
            <p className="text-gray-600 mb-8">Cette conversation n'existe pas ou vous n'y avez pas accès.</p>
            <Link
              href="/dashboard"
              className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition"
            >
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* En-tête de conversation */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <h2 className="font-semibold text-gray-900">{otherUser.name}</h2>
                {product && (
                  <p className="text-sm text-gray-600">concernant : {product.title}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {product && (
                <Link
                  href={`/products/${product.id}`}
                  className="text-emerald-500 hover:text-emerald-600 transition text-sm font-medium"
                >
                  Voir le produit
                </Link>
              )}
              <Link
                href="/dashboard"
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Aucun message dans cette conversation</p>
                <p className="text-gray-400 text-sm mt-2">Soyez le premier à envoyer un message !</p>
              </div>
            ) : (
              messages.map((message, index) => {
                const isOwnMessage = message.sender_id === user.id;
                const showDate = index === 0 || 
                  formatDate(messages[index - 1].timestamp) !== formatDate(message.timestamp);
                
                return (
                  <div key={message.id}>
                    {showDate && (
                      <div className="text-center text-xs text-gray-500 my-4">
                        {formatDate(message.timestamp)}
                      </div>
                    )}
                    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md ${isOwnMessage ? 'order-2' : 'order-1'}`}>
                        <div className={`px-4 py-2 rounded-lg ${
                          isOwnMessage 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <div className={`text-xs text-gray-500 mt-1 ${
                          isOwnMessage ? 'text-right' : 'text-left'
                        }`}>
                          {formatTime(message.timestamp)}
                          {isOwnMessage && (
                            <span className="ml-1">
                              {message.read ? '✓✓' : '✓'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Formulaire d'envoi */}
        <form onSubmit={handleSendMessage} className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Tapez votre message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none"
              disabled={sending}
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || sending}
              className="bg-emerald-500 text-white p-2 rounded-lg hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? (
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
        </form>

        {/* Navigation rapide */}
        <div className="mt-6 flex justify-center space-x-4">
          {product && (
            <Link
              href={`/products/${product.id}`}
              className="text-emerald-500 hover:text-emerald-600 transition font-medium"
            >
              ← Retour au produit
            </Link>
          )}
          <Link
            href="/dashboard"
            className="text-gray-500 hover:text-gray-700 transition"
          >
            Tableau de bord
          </Link>
          <Link
            href="/products"
            className="text-gray-500 hover:text-gray-700 transition"
          >
            Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
