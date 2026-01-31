'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const conversationId = params.conversationId;
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  
  const [conversation, setConversation] = useState(null);
  const [otherUser, setOtherUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Step 2: Mark incoming messages as read
  useEffect(() => {
    if (!user || messages.length === 0) return;

    const markMessagesAsRead = async () => {
      const unreadMessageIds = messages
        .filter(msg => !msg.read_at && msg.sender_id !== user.id)
        .map(msg => msg.id);

      if (unreadMessageIds.length > 0) {
        await supabase
          .from('messages')
          .update({ read_at: new Date().toISOString() })
          .in('id', unreadMessageIds);
      }
    };

    markMessagesAsRead();
  }, [messages, user]);


  const fetchChatData = useCallback(async (currentUser) => {
    if (!currentUser || !conversationId) return;

    setLoading(true);
    try {
      // Fetch conversation details
      const { data: convData, error: convError } = await supabase
        .from('conversations')
        .select(`
          *,
          product:products(*),
          buyer:profiles!conversations_buyer_id_fkey(id, first_name, last_name, avatar_url),
          seller:profiles!conversations_seller_id_fkey(id, first_name, last_name, avatar_url)
        `)
        .eq('id', conversationId)
        .single();

      if (convError) throw convError;
      
      // Check if user is part of the conversation
      if (currentUser.id !== convData.buyer.id && currentUser.id !== convData.seller.id) {
        throw new Error("Vous n'êtes pas autorisé à voir cette conversation.");
      }

      setConversation(convData);
      
      const otherP = currentUser.id === convData.buyer.id ? convData.seller : convData.buyer;
      setOtherUser(otherP);

      // Fetch initial messages, including the new 'read_at' column
      const { data: initialMessages, error: messagesError } = await supabase
        .from('messages')
        .select('*, read_at')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (messagesError) throw messagesError;
      setMessages(initialMessages || []);

    } catch (error) {
      console.error('Erreur lors de la récupération de la conversation:', JSON.stringify(error, null, 2));
    } finally {
      setLoading(false);
    }
  }, [conversationId]);
  
  useEffect(() => {
    const checkUserAndFetchData = async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) {
        router.push(`/auth/login?redirect=/chat/${conversationId}`);
        return;
      }
      setUser(currentUser);
      fetchChatData(currentUser);
    };

    checkUserAndFetchData();
    
    // Set up real-time subscription for both new messages and read status updates
    const channel = supabase
      .channel(`chat:${conversationId}`)
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`
      }, (payload) => {
        // To prevent duplicates, only add the message if it's from the other user.
        // The sender's own message is added optimistically in handleSendMessage.
        if (user && payload.new.sender_id !== user.id) {
          setMessages(currentMessages => [...currentMessages, payload.new]);
        }
      })
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`
      }, (payload) => {
         // When a message is updated (e.g., read_at is set), update its state
        setMessages(currentMessages => 
          currentMessages.map(msg => 
            msg.id === payload.new.id ? payload.new : msg
          )
        );
      })
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };

  }, [conversationId, router, fetchChatData]);

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || sending || !user) return;

    setSending(true);
    
    // We add .select().single() to get the newly created record back
    const { data: newMessageRecord, error } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender_id: user.id,
        content: newMessage.trim(),
      })
      .select('*, read_at') // Also select the new read_at column
      .single();

    if (error) {
      console.error("Erreur lors de l'envoi du message:", JSON.stringify(error, null, 2));
    } else if (newMessageRecord) {
      // Add the new message to the local state for an instant UI update for the sender.
      // The real-time subscription will handle updates for the other user.
      setMessages(currentMessages => [...currentMessages, newMessageRecord]);
      setNewMessage('');
    }
    setSending(false);
  };

  const formatTime = (timestamp) => new Date(timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Aujourd'hui";
    if (date.toDateString() === yesterday.toDateString()) return 'Hier';
    return date.toLocaleDateString('fr-FR');
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16"><p>Chargement de la conversation...</p></div>;
  }

  if (!conversation || !otherUser) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Conversation non trouvée</h1>
          <p className="text-gray-600 mb-8">Cette conversation n'existe pas ou vous n'y avez pas accès.</p>
          <Link href="/dashboard" className="bg-iramarket-green text-white px-6 py-3 rounded-lg">
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-4">
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full">
                {otherUser.avatar_url && <img src={otherUser.avatar_url} alt={(`${otherUser.first_name || ''} ${otherUser.last_name || ''}`).trim()} className="w-full h-full rounded-full object-cover"/>}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{(`${otherUser.first_name || ''} ${otherUser.last_name || ''}`).trim()}</h2>
                {conversation.product && (
                  <p className="text-sm text-gray-600">concernant : {conversation.product.title}</p>
                )}
              </div>
            </div>
            {conversation.product && (
              <Link href={`/products/${conversation.product.id}`} className="text-iramarket-green hover:text-iramarket-green-dark text-sm font-medium">
                Voir le produit
              </Link>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => {
              const isOwnMessage = message.sender_id === user.id;
              const showDate = index === 0 || formatDate(messages[index - 1].created_at) !== formatDate(message.created_at);
              
              return (
                <div key={message.id}>
                  {showDate && <div className="text-center text-xs text-gray-500 my-4">{formatDate(message.created_at)}</div>}
                  <div className={`flex items-end gap-2 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md`}>
                      <div className={`px-4 py-2 rounded-lg ${isOwnMessage ? 'bg-iramarket-green text-white' : 'bg-gray-100 text-gray-900'}`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div className={`flex items-center space-x-2 mt-1 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                        <span className={`text-xs text-gray-500`}>
                          {formatTime(message.created_at)}
                        </span>
                        {isOwnMessage && (
                          <span className={`text-xs ${message.read_at ? 'text-blue-500' : 'text-gray-400'}`}>
                            {message.read_at ? 'Lu' : 'Délivré'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} className="bg-white border-t p-4">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Tapez votre message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none"
                disabled={sending}
              />
              <button
                type="submit"
                disabled={!newMessage.trim() || sending}
                className="bg-iramarket-green text-white p-2 rounded-lg hover:bg-iramarket-green-dark disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
