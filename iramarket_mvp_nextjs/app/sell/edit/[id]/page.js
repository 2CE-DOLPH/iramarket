'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';
import withSellerProtection from '@/components/withSellerProtection';

function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id;
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkUser();
    fetchProduct();
  }, [productId]);

  const [user, setUser] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: '',
    location: '',
  });

  const categories = [
    'Électronique',
    'Mode',
    'Maison & Jardin',
    'Sport & Loisirs',
    'Véhicules',
    'Emploi & Services',
    'Immobilier',
    'Animaux',
    'Autre'
  ];

  const conditions = [
    'Neuf',
    'Comme neuf',
    'Bon état',
    'Correct',
    'Pour pièces'
  ];

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login?redirect=/sell/edit/' + productId);
        return;
      }
      setUser(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
      router.push('/auth/login?redirect=/sell/edit/' + productId);
    }
  };

  const fetchProduct = async () => {
    try {
      const { data: productData, error: fetchError } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .single();

      if (fetchError) {
        throw fetchError;
      }
      
      if (productData) {
        // Vérifier si l'utilisateur est le propriétaire
        if (user && productData.seller_id !== user.id) {
          router.push('/dashboard');
          return;
        }
        
        setProduct(productData);
        setFormData({
          title: productData.title,
          description: productData.description,
          price: productData.price.toString(),
          category: productData.category,
          condition: productData.condition,
          location: productData.location || '', // Ensure location is not null
        });
        
        // Préparer les images existantes
        const existingImages = (productData.image_urls || []).map((img, index) => ({
          id: `existing_${index}`,
          preview: img,
          isExisting: true
        }));
        setUploadedImages(existingImages);
      } else {
        // Product not found
        setProduct(null);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération du produit:', error);
      setError('Impossible de charger le produit.');
      setProduct(null); // Explicitly set to null if error occurs
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Date.now() + Math.random(),
      isExisting: false
    }));
    
    setUploadedImages(prev => [...prev, ...newImages].slice(0, 5));
  };

  const removeImage = (imageId) => {
    const image = uploadedImages.find(img => img.id === imageId);
    if (image && image.isExisting) {
      setRemovedImages(prev => [...prev, image.preview]);
    }
    setUploadedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Le titre est requis');
      return false;
    }
    if (!formData.description.trim()) {
      setError('La description est requise');
      return false;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      setError('Le prix doit être supérieur à 0');
      return false;
    }
    if (!formData.category) {
      setError('La catégorie est requise');
      return false;
    }
    if (!formData.condition) {
      setError('L\'état est requis');
      return false;
    }
    if (uploadedImages.length === 0) {
      setError('Au moins une photo est requise');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (!validateForm()) {
      return;
    }

    setSaving(true);

    try {
      // 1. Delete removed images from Supabase Storage
      for (const imageUrl of removedImages) {
        const bucketName = 'product-images';
        // Extract the file path from the full URL
        const filePath = imageUrl.substring(imageUrl.indexOf(`${bucketName}/`) + bucketName.length + 1);
        const { error: deleteError } = await supabase.storage
          .from(bucketName)
          .remove([filePath]);

        if (deleteError) {
          console.error(`Erreur lors de la suppression de l'image ${filePath}:`, deleteError);
          // Decide if you want to throw an error or just log and continue
        }
      }

      // 2. Upload new images to Supabase Storage and collect all image URLs
      const newImageUrls = [];
      // Collect existing images that were not marked for removal
      const existingKeptImages = uploadedImages
        .filter(img => img.isExisting && !removedImages.includes(img.preview))
        .map(img => img.preview);
      
      newImageUrls.push(...existingKeptImages);

      for (const image of uploadedImages) {
        if (!image.isExisting) {
          // New image to upload
          const file = image.file;
          const fileName = `${user.id}/${Date.now()}_${file.name}`;
          
          const { error: uploadError } = await supabase.storage
            .from('product-images')
            .upload(fileName, file);

          if (uploadError) {
            throw new Error(`Erreur lors du téléversement de l'image : ${uploadError.message}`);
          }

          const { data: { publicUrl } } = supabase.storage
            .from('product-images')
            .getPublicUrl(fileName);
          
          newImageUrls.push(publicUrl);
        }
      }

      // 3. Update product data in the database
      const updatedProductData = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        condition: formData.condition,
        location: formData.location,
        image_urls: newImageUrls, // Update with new and kept image URLs
      };

      const { error: updateError } = await supabase
        .from('products')
        .update(updatedProductData)
        .eq('id', productId);

      if (updateError) {
        throw new Error(`Erreur lors de la mise à jour du produit : ${updateError.message}`);
      }
      
      setSuccess(true);
      
      // Redirection après 2 secondes vers le dashboard
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);

    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la mise à jour');
    } finally {
      setSaving(false);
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
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-6"></div>
            <div className="bg-gray-200 h-96 rounded-lg mb-8"></div>
            <div className="space-y-4">
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h1>
            <p className="text-gray-600 mb-8">Ce produit n'existe pas ou a été supprimé.</p>
            <Link
              href="/dashboard"
              className="bg-iramarket-green text-white px-6 py-3 rounded-lg hover:bg-iramarket-green-dark transition"
            >
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-iramarket-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Annonce mise à jour avec succès !</h2>
            <p className="text-gray-600 mb-6">Vos modifications ont été enregistrées</p>
            <p className="text-gray-500">Redirection vers votre tableau de bord...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Modifier l'annonce</h1>
              <p className="text-gray-600">Mettez à jour les informations de votre produit</p>
            </div>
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

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8">
          <div className="space-y-6">
            {/* Images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photos * (max 5)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {uploadedImages.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.preview}
                      alt="Preview"
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(image.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    {image.isExisting && (
                      <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">
                        Actuel
                      </span>
                    )}
                  </div>
                ))}
                {uploadedImages.length < 5 && (
                  <label className="border-2 border-dashed border-gray-300 rounded-lg h-24 flex items-center justify-center cursor-pointer hover:border-iramarket-green transition">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="text-center">
                      <svg className="w-6 h-6 text-gray-400 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      <span className="text-xs text-gray-500">Ajouter</span>
                    </div>
                  </label>
                )}
              </div>
            </div>

            {/* Titre */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Titre de l'annonce *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                placeholder="Ex: iPhone 13 Pro 128GB"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.title.length}/100 caractères</p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none resize-none text-gray-900"
                placeholder="Décrivez votre produit en détail (état, âge, caractéristiques...)"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.description.length}/2000 caractères</p>
            </div>

            {/* Prix et Catégorie */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  Prix * (€)
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                  placeholder="0.00"
                />
              </div>
              
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* État et Localisation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-2">
                  État du produit *
                </label>
                <select
                  id="condition"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                >
                  <option value="">Sélectionner l'état</option>
                  {conditions.map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Localisation
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iramarket-green focus:border-iramarket-green outline-none text-gray-900"
                  placeholder="Ex: Paris, 75001"
                />
              </div>
            </div>

            {/* Erreur */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-iramarket-green text-white py-3 rounded-lg font-semibold hover:bg-iramarket-green-dark focus:outline-none focus:ring-2 focus:ring-iramarket-green focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Mise à jour en cours...' : 'Enregistrer les modifications'}
              </button>
              
              <Link
                href="/dashboard"
                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold text-center hover:bg-gray-50 transition"
              >
                Annuler
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default withSellerProtection(EditProductPage);
