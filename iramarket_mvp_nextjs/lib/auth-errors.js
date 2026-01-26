/**
 * This file contains a centralized function to map Supabase authentication errors
 * to user-friendly French messages.
 */

/**
 * Translates a Supabase auth error message into a French, user-friendly string.
 * @param {Error} error - The error object from Supabase.
 * @returns {string} A user-friendly error message in French.
 */
export function getFrenchErrorMessage(error) {
  if (!error || !error.message) {
    return "Une erreur inattendue est survenue. Veuillez réessayer.";
  }

  // Source for some messages: https://supabase.com/docs/reference/javascript/auth-signup
  switch (error.message) {
    case 'Invalid login credentials':
      return "L'adresse e-mail ou le mot de passe est incorrect.";
    
    case 'User already registered':
      return "Un utilisateur avec cette adresse e-mail existe déjà. Essayez de vous connecter.";

    case 'Password should be at least 6 characters':
      return "Le mot de passe doit contenir au moins 6 caractères.";
    
    case 'Password must have at least one special character':
      return "Le mot de passe doit contenir au moins un caractère spécial.";
      
    case 'To signup, please provide your email':
        return "Veuillez fournir votre adresse e-mail pour vous inscrire.";

    case 'Unable to validate email address: invalid format':
      return "Le format de l'adresse e-mail est invalide.";

    case 'Email rate limit exceeded':
    case 'For security purposes, you can only request this once every 60 seconds':
      return "Vous avez fait trop de demandes. Veuillez patienter un instant avant de réessayer.";

    // Password reset specific
    case 'User not found': // This might be revealed in some cases
      return "Aucun utilisateur trouvé avec cette adresse e-mail."; // Security note: often better to use a generic message.

    default:
      return "Une erreur de communication est survenue. Veuillez vérifier votre connexion et réessayer.";
  }
}
