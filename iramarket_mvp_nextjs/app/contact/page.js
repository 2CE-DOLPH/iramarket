'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'envoi du formulaire
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitMessage('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        category: 'general'
      });
    } catch (error) {
      setSubmitMessage('Une erreur est survenue. Veuillez réessayer plus tard.');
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
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-iramarket-green-dark to-iramarket-green text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Notre équipe est à votre disposition pour répondre à toutes vos questions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/how-it-works"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Comment ça marche
            </Link>
            <Link
              href="/security"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Notre sécurité
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              📞 Plusieurs façons de nous contacter
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choisissez le moyen qui vous convient le mieux
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Email
              </h3>
              <p className="text-gray-600 mb-4">
                Pour toutes vos questions générales
              </p>
              <a href="mailto:contact@iramarket.com" className="text-iramarket-green hover:text-iramarket-green-dark font-medium">
                contact@iramarket.com
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Téléphone
              </h3>
              <p className="text-gray-600 mb-4">
                Du lundi au vendredi, 9h-18h
              </p>
              <a href="tel:+33123456789" className="text-iramarket-green hover:text-iramarket-green-dark font-medium">
                +33 1 23 45 67 89
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Adresse
              </h3>
              <p className="text-gray-600 mb-4">
                Notre siège social
              </p>
              <p className="text-iramarket-green hover:text-iramarket-green-dark font-medium">
                123 Avenue des Champs-Élysées<br />
                75008 Paris, France
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ✉️ Envoyez-nous un message
            </h2>
            <p className="text-lg text-gray-600">
              Nous vous répondrons dans les plus brefs délais
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-8">
            {submitMessage ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Message envoyé avec succès !
                </h3>
                <p className="text-gray-600 mb-6">{submitMessage}</p>
                <button
                  onClick={() => setSubmitMessage('')}
                  className="text-iramarket-green hover:text-iramarket-green-dark font-medium"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                      placeholder="Jean Dupont"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                      placeholder="jean.dupont@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie *
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                  >
                    <option value="general">Question générale</option>
                    <option value="technical">Support technique</option>
                    <option value="billing">Facturation</option>
                    <option value="security">Sécurité</option>
                    <option value="partnership">Partenariat</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                    placeholder="Décrivez brièvement votre demande"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none resize-none text-gray-900"
                    placeholder="Décrivez en détail votre question ou votre demande..."
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    className="h-4 w-4 text-iramarket-green focus:ring-iramarket-green border-gray-300 rounded"
                  />
                  <label htmlFor="consent" className="ml-2 text-sm text-gray-600">
                    J'accepte que mes informations soient traitées conformément à la 
                    <Link href="/privacy" className="text-iramarket-green hover:text-iramarket-green-dark underline ml-1">
                      politique de confidentialité
                    </Link>
                  </label>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-iramarket-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-iramarket-green-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ❓ Questions fréquentes
            </h2>
            <p className="text-lg text-gray-600">
              Trouvez rapidement des réponses à vos questions
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Comment puis-je suivre l'état de ma commande ?
              </h3>
              <p className="text-gray-600">
                Vous pouvez suivre l'état de votre commande directement depuis votre espace 
                personnel dans la section "Mes achats". Vous y trouverez toutes les informations 
                sur l'expédition et la livraison.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Quels sont les délais de réponse du support client ?
              </h3>
              <p className="text-gray-600">
                Nous nous engageons à répondre à tous les emails dans un délai de 24 heures 
                ouvrables. Pour les urgences, vous pouvez nous contacter par téléphone du 
                lundi au vendredi de 9h à 18h.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Comment signaler un problème de sécurité ?
              </h3>
              <p className="text-gray-600">
                Pour tout problème de sécurité, contactez-nous immédiatement à 
                security@iramarket.com ou utilisez notre formulaire de signalement 
                disponible sur la page sécurité.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Puis-je modifier ou annuler mon annonce ?
              </h3>
              <p className="text-gray-600">
                Oui, vous pouvez modifier ou annuler votre annonce à tout moment depuis 
                votre espace personnel dans la section "Mes ventes".
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Contact d'urgence
            </h2>
            <p className="text-gray-600 mb-6">
              Pour toute urgence concernant la sécurité ou des transactions suspectes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:emergency@iramarket.com" className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                emergency@iramarket.com
              </a>
              <a href="tel:+33123456789" className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition">
                Urgence : +33 1 23 45 67 89
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-iramarket-green-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Rejoignez la communauté Iramarket
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Des milliers d'utilisateurs nous font déjà confiance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              S'inscrire gratuitement
            </Link>
            <Link
              href="/products"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Découvrir les produits
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
