'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function SuggestionsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [canSubmit, setCanSubmit] = useState(true);
  const [nextSubmissionTime, setNextSubmissionTime] = useState(null);

  useEffect(() => {
    setMounted(true);
    checkUser();
    
    // Récupérer les données du formulaire depuis le localStorage si elles existent
    const savedFormData = localStorage.getItem('suggestionFormData');
    if (savedFormData) {
      try {
        const parsed = JSON.parse(savedFormData);
        setFormData(parsed);
        setShowForm(true);
      } catch (error) {
        console.error('Erreur lors de la récupération des données du formulaire:', error);
      }
    }
  }, []);

  // Effet pour gérer le décompte
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && submitMessage.includes('Merci')) {
      // Rediriger vers l'accueil quand le décompte atteint 0
      router.push('/');
    }
  }, [countdown, submitMessage]);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      
      // Vérifier si l'utilisateur peut soumettre une suggestion
      if (user) {
        await checkCanSubmit(user.id);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
    }
  };

  const checkCanSubmit = async (userId) => {
    try {
      // Vérifier d'abord dans le localStorage
      const lastSubmission = localStorage.getItem(`lastSuggestion_${userId}`);
      if (lastSubmission) {
        const lastTime = new Date(lastSubmission);
        const now = new Date();
        const timeDiff = now - lastTime;
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setCanSubmit(false);
          const nextTime = new Date(lastTime.getTime() + 24 * 60 * 60 * 1000);
          setNextSubmissionTime(nextTime);
          return;
        }
      }
      
      // Vérifier dans la base de données
      const { data, error } = await supabase
        .from('suggestions')
        .select('created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1);

      if (error) throw error;

      if (data && data.length > 0) {
        const lastSubmission = new Date(data[0].created_at);
        const now = new Date();
        const timeDiff = now - lastSubmission;
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setCanSubmit(false);
          const nextTime = new Date(lastSubmission.getTime() + 24 * 60 * 60 * 1000);
          setNextSubmissionTime(nextTime);
          localStorage.setItem(`lastSuggestion_${userId}`, lastSubmission.toISOString());
        } else {
          setCanSubmit(true);
          localStorage.removeItem(`lastSuggestion_${userId}`);
        }
      } else {
        setCanSubmit(true);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de soumission:', error);
      setCanSubmit(true); // En cas d'erreur, autoriser la soumission
    }
  };

  const handleShowForm = () => {
    setShowForm(true);
    setSubmitMessage('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Vérifier si l'utilisateur peut soumettre
    if (!canSubmit) {
      setSubmitMessage('Vous devez attendre 24 heures avant de pouvoir soumettre une nouvelle suggestion.');
      return;
    }
    
    // Vérifier si l'utilisateur est connecté
    if (!user) {
      // Sauvegarder les données du formulaire dans le localStorage
      localStorage.setItem('suggestionFormData', JSON.stringify(formData));
      // Rediriger vers la page de connexion avec l'URL de retour
      router.push('/auth/login?redirect=/suggestions');
      return;
    }
    
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('suggestions')
        .insert([
          {
            user_id: user.id,
            user_email: user.email,
            user_name: user.user_metadata?.full_name || user.email,
            subject: formData.subject,
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        throw error;
      }

      // Enregistrer la soumission dans le localStorage
      localStorage.setItem(`lastSuggestion_${user.id}`, new Date().toISOString());
      
      setSubmitMessage('Merci pour votre suggestion ! Nous apprécions votre feedback et nous l\'examinerons attentivement.');
      setFormData({ subject: '', message: '' });
      setShowForm(false);
      setCanSubmit(false);
      
      // Calculer la prochaine date de soumission
      const nextTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
      setNextSubmissionTime(nextTime);
      
      // Nettoyer le localStorage après soumission réussie
      localStorage.removeItem('suggestionFormData');
      
      // Démarrer le décompte de 5 secondes avant redirection vers l'accueil
      setCountdown(5);
    } catch (error) {
      console.error('Erreur lors de l\'envoi de la suggestion:', error);
      setSubmitMessage(`Une erreur est survenue lors de l'envoi: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* En-tête de la page */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Vos suggestions comptent
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Chez Iramarket, nous sommes à l'écoute de notre communauté. 
            Vos idées et suggestions nous aident à améliorer continuellement notre plateforme.
          </p>
        </div>

        {/* Section principale */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Partagez vos idées avec nous
            </h2>
            <p className="text-gray-600 mb-6">
              Que ce soit pour améliorer l'interface, ajouter de nouvelles fonctionnalités 
              ou simplement nous faire part de votre expérience, votre avis est précieux.
            </p>
            
            {!canSubmit && user && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold text-yellow-800">Limite de soumission atteinte</span>
                </div>
                <p className="text-yellow-700 text-sm mb-2">
                  Vous avez déjà soumis une suggestion récemment. Pour garantir la qualité de notre traitement, 
                  vous devez attendre 24 heures avant de pouvoir en soumettre une nouvelle.
                </p>
                {nextSubmissionTime && (
                  <p className="text-yellow-600 text-xs">
                    Prochaine soumission possible : {nextSubmissionTime.toLocaleString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                )}
              </div>
            )}
            
            <button
              onClick={handleShowForm}
              disabled={!canSubmit && user}
              className={`px-8 py-3 rounded-lg font-semibold transition text-lg ${
                !canSubmit && user 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-emerald-500 text-white hover:bg-emerald-600'
              }`}
            >
              {(!canSubmit && user) ? 'Indisponible (24h)' : 'Envoyer une suggestion'}
            </button>
          </div>

          {/* Formulaire de suggestion */}
          {showForm && (
            <div className="border-t pt-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Formulaire de suggestion
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {!user && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-blue-800 text-sm">
                      <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Vous pourrez soumettre votre suggestion après avoir cliqué sur "Envoyer". 
                      Nous vous inviterons alors à vous connecter.
                    </p>
                  </div>
                )}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none text-gray-900"
                    placeholder="Ex: Amélioration de la recherche, nouvelle fonctionnalité..."
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Votre message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none resize-none text-gray-900"
                    placeholder="Décrivez votre suggestion en détail..."
                  />
                </div>
                
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer la suggestion'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Message de confirmation */}
          {submitMessage && (
            <div className={`mt-6 p-6 rounded-lg ${
              submitMessage.includes('Merci') 
                ? 'bg-green-50 border border-green-200 text-green-800' 
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {submitMessage.includes('Merci') ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      )}
                    </svg>
                    <span className="font-semibold">
                      {submitMessage.includes('Merci') ? 'Suggestion envoyée avec succès !' : 'Erreur'}
                    </span>
                  </div>
                  <p className="text-sm">{submitMessage}</p>
                </div>
                {countdown > 0 && (
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{countdown}</div>
                    <p className="text-xs text-gray-600">redirection vers l'accueil</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Section informations supplémentaires */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Nous écoutons</h3>
            <p className="text-gray-600 text-sm">
              Chaque suggestion est lue et analysée par notre équipe
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Amélioration continue</h3>
            <p className="text-gray-600 text-sm">
              Vos idées nous aident à faire évoluer la plateforme
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Communauté d'abord</h3>
            <p className="text-gray-600 text-sm">
              Votre expérience est notre priorité absolue
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
