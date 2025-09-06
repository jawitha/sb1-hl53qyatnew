import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'es' | 'fr' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

interface LanguageProviderProps {
  children: ReactNode;
}

// Translation dictionaries
const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.create': 'Create Snippet',
    'nav.calendar': 'Calendar',
    'nav.settings': 'Settings',
    'nav.signOut': 'Sign Out',
    
    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.title': 'Content Dashboard',
    'dashboard.subtitle': 'Manage and organize your social media snippets',
    'dashboard.createSnippet': 'Create Snippet',
    'dashboard.calendarView': 'Calendar View',
    'dashboard.search': 'Search snippets by content, tags, or platform...',
    'dashboard.filters': 'Filters',
    'dashboard.noSnippets': 'Ready to create?',
    'dashboard.noSnippetsDesc': 'Start building your content library with AI-powered snippets for all your social platforms.',
    'dashboard.createFirst': 'Create First Snippet',
    'dashboard.noResults': 'No snippets found',
    'dashboard.noResultsDesc': 'No snippets match your current filters. Try adjusting your filter settings.',
    'dashboard.clearFilters': 'Clear Filters',
    'dashboard.totalSnippets': 'All Snippets',
    'dashboard.scheduled': 'scheduled',
    
    // Stats
    'stats.total': 'Total Snippets',
    'stats.scheduled': 'Scheduled Posts',
    'stats.thisWeek': 'This Week',
    'stats.aiGenerated': 'AI Generated',
    'stats.platformDistribution': 'Platform Distribution',
    'stats.toneAnalysis': 'Content Tone Analysis',
    
    // Snippet Form
    'form.createSnippet': 'Create New Snippet',
    'form.editSnippet': 'Edit Snippet',
    'form.manualEntry': 'Manual Entry',
    'form.aiGenerator': 'AI Generator',
    'form.content': 'Content',
    'form.contentPlaceholder': 'Write your snippet here...',
    'form.platform': 'Platform',
    'form.tone': 'Tone',
    'form.tags': 'Tags',
    'form.tagsPlaceholder': 'Add tags (comma or enter to separate)',
    'form.schedule': 'Schedule this snippet',
    'form.goal': 'What\'s your content goal?',
    'form.goalPlaceholder': 'e.g., Promote our new product, Share industry insights, Inspire my audience...',
    'form.keywords': 'Keywords',
    'form.keywordsPlaceholder': 'Add keywords (comma or enter to separate)',
    'form.generate': 'Generate Snippet',
    'form.generating': 'Generating...',
    'form.save': 'Save Snippet',
    'form.update': 'Update Snippet',
    'form.cancel': 'Cancel',
    'form.characters': 'characters',
    
    // Platforms
    'platform.instagram': 'Instagram',
    'platform.twitter': 'Twitter',
    'platform.linkedin': 'LinkedIn',
    'platform.tiktok': 'TikTok',
    
    // Tones
    'tone.professional': 'Professional',
    'tone.casual': 'Casual',
    'tone.humorous': 'Humorous',
    'tone.inspirational': 'Inspirational',
    'tone.educational': 'Educational',
    
    // Actions
    'action.copy': 'Copy',
    'action.edit': 'Edit',
    'action.delete': 'Delete',
    'action.postNow': 'Post Now',
    'action.save': 'Save',
    'action.cancel': 'Cancel',
    'action.close': 'Close',
    'action.clearAll': 'Clear All',
    
    // Settings
    'settings.title': 'Account Settings',
    'settings.subtitle': 'Manage your account preferences and security',
    'settings.profile': 'Profile Information',
    'settings.displayName': 'Display Name',
    'settings.email': 'Email Address',
    'settings.memberSince': 'Member Since',
    'settings.changePassword': 'Change Password',
    'settings.currentPassword': 'Current Password',
    'settings.newPassword': 'New Password',
    'settings.confirmPassword': 'Confirm New Password',
    'settings.preferences': 'Preferences',
    'settings.theme': 'Theme',
    'settings.lightMode': 'Light Mode',
    'settings.darkMode': 'Dark Mode',
    'settings.language': 'Language',
    'settings.emailNotifications': 'Email Notifications',
    'settings.receiveEmails': 'Receive email updates',
    'settings.saveSettings': 'Save Settings',
    
    // Calendar
    'calendar.title': 'Content Calendar',
    'calendar.subtitle': 'Schedule and manage your social media snippets',
    'calendar.scheduleSnippet': 'Schedule Snippet',
    'calendar.filterContent': 'Filter Scheduled Content',
    'calendar.totalScheduled': 'Total Scheduled',
    'calendar.month': 'Month',
    'calendar.week': 'Week',
    'calendar.day': 'Day',
    'calendar.today': 'Today',
    
    // Messages
    'message.copied': 'Content copied to clipboard!',
    'message.snippetCreated': 'Snippet created successfully!',
    'message.snippetUpdated': 'Snippet updated successfully!',
    'message.snippetDeleted': 'Snippet deleted successfully!',
    'message.settingsSaved': 'Settings saved successfully!',
    'message.passwordChanged': 'Password changed successfully!',
    'message.displayNameUpdated': 'Display name updated successfully!',
    'message.loading': 'Loading...',
    'message.loadingSnippets': 'Loading your snippets...',
    'message.loadingSettings': 'Loading settings...',
    
    // Errors
    'error.failedToLoad': 'Failed to load',
    'error.failedToSave': 'Failed to save',
    'error.failedToDelete': 'Failed to delete',
    'error.fillAllFields': 'Please fill in all fields',
    'error.passwordTooShort': 'Password must be at least 6 characters',
    'error.passwordsNoMatch': 'Passwords do not match',
    'error.incorrectPassword': 'Current password is incorrect',
    
    // Auth
    'auth.welcomeBack': 'Welcome Back',
    'auth.createAccount': 'Create Account',
    'auth.signIn': 'Sign in to access your snippets',
    'auth.joinSnippetNest': 'Join SnippetNest to organize your content',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.signInButton': 'Sign In',
    'auth.signUpButton': 'Sign Up',
    'auth.noAccount': 'Don\'t have an account?',
    'auth.hasAccount': 'Already have an account?',
    'auth.signUp': 'Sign up',
    'auth.signInLink': 'Sign in',
    
    // Landing
    'landing.title': 'Save. Generate. Schedule.',
    'landing.subtitle': 'Social Snippets, Smarter.',
    'landing.description': 'Supercharge your content with AI-powered snippet tools. Create, organize, and schedule your social media content in one place.',
    'landing.startFree': 'Start Free',
    'landing.features': 'Feature-rich snippet management',
    'landing.featuresDesc': 'Everything you need to streamline your social media workflow in one powerful tool.',
    'landing.testimonials': 'Loved by creators everywhere',
    'landing.testimonialsDesc': 'Join thousands of content creators who\'ve revolutionized their social media workflow',
    'landing.pricing': 'Simple, powerful pricing',
    'landing.pricingDesc': 'Everything you need for serious social media management in one plan',
    'landing.readyToLevel': 'Ready to Level Up Your',
    'landing.contentGame': 'Content Game?',
    'landing.startCreating': 'Start creating, scheduling, and managing social media content with ease — powered by AI.',
    'landing.startTrial': 'Start Your Free Trial',
    'landing.freeTrial': '7-day free trial',
    'landing.noCard': 'No credit card required',
    'landing.cancelAnytime': 'Cancel anytime',
  },
  es: {
    // Navigation
    'nav.dashboard': 'Panel',
    'nav.create': 'Crear Snippet',
    'nav.calendar': 'Calendario',
    'nav.settings': 'Configuración',
    'nav.signOut': 'Cerrar Sesión',
    
    // Dashboard
    'dashboard.welcome': 'Bienvenido de nuevo',
    'dashboard.title': 'Panel de Contenido',
    'dashboard.subtitle': 'Gestiona y organiza tus snippets de redes sociales',
    'dashboard.createSnippet': 'Crear Snippet',
    'dashboard.calendarView': 'Vista de Calendario',
    'dashboard.search': 'Buscar snippets por contenido, etiquetas o plataforma...',
    'dashboard.filters': 'Filtros',
    'dashboard.noSnippets': '¿Listo para crear?',
    'dashboard.noSnippetsDesc': 'Comienza a construir tu biblioteca de contenido con snippets potenciados por IA para todas tus plataformas sociales.',
    'dashboard.createFirst': 'Crear Primer Snippet',
    'dashboard.noResults': 'No se encontraron snippets',
    'dashboard.noResultsDesc': 'Ningún snippet coincide con tus filtros actuales. Intenta ajustar la configuración de filtros.',
    'dashboard.clearFilters': 'Limpiar Filtros',
    'dashboard.totalSnippets': 'Todos los Snippets',
    'dashboard.scheduled': 'programados',
    
    // Stats
    'stats.total': 'Total de Snippets',
    'stats.scheduled': 'Publicaciones Programadas',
    'stats.thisWeek': 'Esta Semana',
    'stats.aiGenerated': 'Generados por IA',
    'stats.platformDistribution': 'Distribución por Plataforma',
    'stats.toneAnalysis': 'Análisis de Tono de Contenido',
    
    // Snippet Form
    'form.createSnippet': 'Crear Nuevo Snippet',
    'form.editSnippet': 'Editar Snippet',
    'form.manualEntry': 'Entrada Manual',
    'form.aiGenerator': 'Generador IA',
    'form.content': 'Contenido',
    'form.contentPlaceholder': 'Escribe tu snippet aquí...',
    'form.platform': 'Plataforma',
    'form.tone': 'Tono',
    'form.tags': 'Etiquetas',
    'form.tagsPlaceholder': 'Agregar etiquetas (coma o enter para separar)',
    'form.schedule': 'Programar este snippet',
    'form.goal': '¿Cuál es tu objetivo de contenido?',
    'form.goalPlaceholder': 'ej., Promocionar nuestro nuevo producto, Compartir insights de la industria, Inspirar a mi audiencia...',
    'form.keywords': 'Palabras Clave',
    'form.keywordsPlaceholder': 'Agregar palabras clave (coma o enter para separar)',
    'form.generate': 'Generar Snippet',
    'form.generating': 'Generando...',
    'form.save': 'Guardar Snippet',
    'form.update': 'Actualizar Snippet',
    'form.cancel': 'Cancelar',
    'form.characters': 'caracteres',
    
    // Platforms
    'platform.instagram': 'Instagram',
    'platform.twitter': 'Twitter',
    'platform.linkedin': 'LinkedIn',
    'platform.tiktok': 'TikTok',
    
    // Tones
    'tone.professional': 'Profesional',
    'tone.casual': 'Casual',
    'tone.humorous': 'Humorístico',
    'tone.inspirational': 'Inspiracional',
    'tone.educational': 'Educativo',
    
    // Actions
    'action.copy': 'Copiar',
    'action.edit': 'Editar',
    'action.delete': 'Eliminar',
    'action.postNow': 'Publicar Ahora',
    'action.save': 'Guardar',
    'action.cancel': 'Cancelar',
    'action.close': 'Cerrar',
    'action.clearAll': 'Limpiar Todo',
    
    // Settings
    'settings.title': 'Configuración de Cuenta',
    'settings.subtitle': 'Gestiona las preferencias de tu cuenta y seguridad',
    'settings.profile': 'Información del Perfil',
    'settings.displayName': 'Nombre para Mostrar',
    'settings.email': 'Dirección de Email',
    'settings.memberSince': 'Miembro Desde',
    'settings.changePassword': 'Cambiar Contraseña',
    'settings.currentPassword': 'Contraseña Actual',
    'settings.newPassword': 'Nueva Contraseña',
    'settings.confirmPassword': 'Confirmar Nueva Contraseña',
    'settings.preferences': 'Preferencias',
    'settings.theme': 'Tema',
    'settings.lightMode': 'Modo Claro',
    'settings.darkMode': 'Modo Oscuro',
    'settings.language': 'Idioma',
    'settings.emailNotifications': 'Notificaciones por Email',
    'settings.receiveEmails': 'Recibir actualizaciones por email',
    'settings.saveSettings': 'Guardar Configuración',
    
    // Calendar
    'calendar.title': 'Calendario de Contenido',
    'calendar.subtitle': 'Programa y gestiona tus snippets de redes sociales',
    'calendar.scheduleSnippet': 'Programar Snippet',
    'calendar.filterContent': 'Filtrar Contenido Programado',
    'calendar.totalScheduled': 'Total Programado',
    'calendar.month': 'Mes',
    'calendar.week': 'Semana',
    'calendar.day': 'Día',
    'calendar.today': 'Hoy',
    
    // Messages
    'message.copied': '¡Contenido copiado al portapapeles!',
    'message.snippetCreated': '¡Snippet creado exitosamente!',
    'message.snippetUpdated': '¡Snippet actualizado exitosamente!',
    'message.snippetDeleted': '¡Snippet eliminado exitosamente!',
    'message.settingsSaved': '¡Configuración guardada exitosamente!',
    'message.passwordChanged': '¡Contraseña cambiada exitosamente!',
    'message.displayNameUpdated': '¡Nombre para mostrar actualizado exitosamente!',
    'message.loading': 'Cargando...',
    'message.loadingSnippets': 'Cargando tus snippets...',
    'message.loadingSettings': 'Cargando configuración...',
    
    // Errors
    'error.failedToLoad': 'Error al cargar',
    'error.failedToSave': 'Error al guardar',
    'error.failedToDelete': 'Error al eliminar',
    'error.fillAllFields': 'Por favor completa todos los campos',
    'error.passwordTooShort': 'La contraseña debe tener al menos 6 caracteres',
    'error.passwordsNoMatch': 'Las contraseñas no coinciden',
    'error.incorrectPassword': 'La contraseña actual es incorrecta',
    
    // Auth
    'auth.welcomeBack': 'Bienvenido de Nuevo',
    'auth.createAccount': 'Crear Cuenta',
    'auth.signIn': 'Inicia sesión para acceder a tus snippets',
    'auth.joinSnippetNest': 'Únete a SnippetNest para organizar tu contenido',
    'auth.email': 'Email',
    'auth.password': 'Contraseña',
    'auth.signInButton': 'Iniciar Sesión',
    'auth.signUpButton': 'Registrarse',
    'auth.noAccount': '¿No tienes una cuenta?',
    'auth.hasAccount': '¿Ya tienes una cuenta?',
    'auth.signUp': 'Regístrate',
    'auth.signInLink': 'Inicia sesión',
    
    // Landing
    'landing.title': 'Guarda. Genera. Programa.',
    'landing.subtitle': 'Snippets Sociales, Más Inteligentes.',
    'landing.description': 'Potencia tu contenido con herramientas de snippets impulsadas por IA. Crea, organiza y programa tu contenido de redes sociales en un solo lugar.',
    'landing.startFree': 'Comenzar Gratis',
    'landing.features': 'Gestión de snippets rica en características',
    'landing.featuresDesc': 'Todo lo que necesitas para optimizar tu flujo de trabajo de redes sociales en una herramienta poderosa.',
    'landing.testimonials': 'Amado por creadores en todas partes',
    'landing.testimonialsDesc': 'Únete a miles de creadores de contenido que han revolucionado su flujo de trabajo de redes sociales',
    'landing.pricing': 'Precios simples y poderosos',
    'landing.pricingDesc': 'Todo lo que necesitas para la gestión seria de redes sociales en un plan',
    'landing.readyToLevel': '¿Listo para Subir de Nivel tu',
    'landing.contentGame': 'Juego de Contenido?',
    'landing.startCreating': 'Comienza a crear, programar y gestionar contenido de redes sociales con facilidad — impulsado por IA.',
    'landing.startTrial': 'Comenzar Tu Prueba Gratuita',
    'landing.freeTrial': 'Prueba gratuita de 7 días',
    'landing.noCard': 'No se requiere tarjeta de crédito',
    'landing.cancelAnytime': 'Cancela en cualquier momento',
  },
  fr: {
    // Navigation
    'nav.dashboard': 'Tableau de Bord',
    'nav.create': 'Créer Snippet',
    'nav.calendar': 'Calendrier',
    'nav.settings': 'Paramètres',
    'nav.signOut': 'Se Déconnecter',
    
    // Dashboard
    'dashboard.welcome': 'Bon retour',
    'dashboard.title': 'Tableau de Bord de Contenu',
    'dashboard.subtitle': 'Gérez et organisez vos snippets de médias sociaux',
    'dashboard.createSnippet': 'Créer Snippet',
    'dashboard.calendarView': 'Vue Calendrier',
    'dashboard.search': 'Rechercher des snippets par contenu, tags ou plateforme...',
    'dashboard.filters': 'Filtres',
    'dashboard.noSnippets': 'Prêt à créer ?',
    'dashboard.noSnippetsDesc': 'Commencez à construire votre bibliothèque de contenu avec des snippets alimentés par IA pour toutes vos plateformes sociales.',
    'dashboard.createFirst': 'Créer Premier Snippet',
    'dashboard.noResults': 'Aucun snippet trouvé',
    'dashboard.noResultsDesc': 'Aucun snippet ne correspond à vos filtres actuels. Essayez d\'ajuster les paramètres de filtre.',
    'dashboard.clearFilters': 'Effacer les Filtres',
    'dashboard.totalSnippets': 'Tous les Snippets',
    'dashboard.scheduled': 'programmés',
    
    // Stats
    'stats.total': 'Total des Snippets',
    'stats.scheduled': 'Publications Programmées',
    'stats.thisWeek': 'Cette Semaine',
    'stats.aiGenerated': 'Générés par IA',
    'stats.platformDistribution': 'Distribution par Plateforme',
    'stats.toneAnalysis': 'Analyse du Ton du Contenu',
    
    // Snippet Form
    'form.createSnippet': 'Créer Nouveau Snippet',
    'form.editSnippet': 'Modifier Snippet',
    'form.manualEntry': 'Saisie Manuelle',
    'form.aiGenerator': 'Générateur IA',
    'form.content': 'Contenu',
    'form.contentPlaceholder': 'Écrivez votre snippet ici...',
    'form.platform': 'Plateforme',
    'form.tone': 'Ton',
    'form.tags': 'Tags',
    'form.tagsPlaceholder': 'Ajouter des tags (virgule ou entrée pour séparer)',
    'form.schedule': 'Programmer ce snippet',
    'form.goal': 'Quel est votre objectif de contenu ?',
    'form.goalPlaceholder': 'ex., Promouvoir notre nouveau produit, Partager des insights de l\'industrie, Inspirer mon audience...',
    'form.keywords': 'Mots-clés',
    'form.keywordsPlaceholder': 'Ajouter des mots-clés (virgule ou entrée pour séparer)',
    'form.generate': 'Générer Snippet',
    'form.generating': 'Génération...',
    'form.save': 'Sauvegarder Snippet',
    'form.update': 'Mettre à Jour Snippet',
    'form.cancel': 'Annuler',
    'form.characters': 'caractères',
    
    // Platforms
    'platform.instagram': 'Instagram',
    'platform.twitter': 'Twitter',
    'platform.linkedin': 'LinkedIn',
    'platform.tiktok': 'TikTok',
    
    // Tones
    'tone.professional': 'Professionnel',
    'tone.casual': 'Décontracté',
    'tone.humorous': 'Humoristique',
    'tone.inspirational': 'Inspirant',
    'tone.educational': 'Éducatif',
    
    // Actions
    'action.copy': 'Copier',
    'action.edit': 'Modifier',
    'action.delete': 'Supprimer',
    'action.postNow': 'Publier Maintenant',
    'action.save': 'Sauvegarder',
    'action.cancel': 'Annuler',
    'action.close': 'Fermer',
    'action.clearAll': 'Tout Effacer',
    
    // Settings
    'settings.title': 'Paramètres du Compte',
    'settings.subtitle': 'Gérez vos préférences de compte et sécurité',
    'settings.profile': 'Informations du Profil',
    'settings.displayName': 'Nom d\'Affichage',
    'settings.email': 'Adresse Email',
    'settings.memberSince': 'Membre Depuis',
    'settings.changePassword': 'Changer le Mot de Passe',
    'settings.currentPassword': 'Mot de Passe Actuel',
    'settings.newPassword': 'Nouveau Mot de Passe',
    'settings.confirmPassword': 'Confirmer le Nouveau Mot de Passe',
    'settings.preferences': 'Préférences',
    'settings.theme': 'Thème',
    'settings.lightMode': 'Mode Clair',
    'settings.darkMode': 'Mode Sombre',
    'settings.language': 'Langue',
    'settings.emailNotifications': 'Notifications Email',
    'settings.receiveEmails': 'Recevoir les mises à jour par email',
    'settings.saveSettings': 'Sauvegarder les Paramètres',
    
    // Calendar
    'calendar.title': 'Calendrier de Contenu',
    'calendar.subtitle': 'Programmez et gérez vos snippets de médias sociaux',
    'calendar.scheduleSnippet': 'Programmer Snippet',
    'calendar.filterContent': 'Filtrer le Contenu Programmé',
    'calendar.totalScheduled': 'Total Programmé',
    'calendar.month': 'Mois',
    'calendar.week': 'Semaine',
    'calendar.day': 'Jour',
    'calendar.today': 'Aujourd\'hui',
    
    // Messages
    'message.copied': 'Contenu copié dans le presse-papiers !',
    'message.snippetCreated': 'Snippet créé avec succès !',
    'message.snippetUpdated': 'Snippet mis à jour avec succès !',
    'message.snippetDeleted': 'Snippet supprimé avec succès !',
    'message.settingsSaved': 'Paramètres sauvegardés avec succès !',
    'message.passwordChanged': 'Mot de passe changé avec succès !',
    'message.displayNameUpdated': 'Nom d\'affichage mis à jour avec succès !',
    'message.loading': 'Chargement...',
    'message.loadingSnippets': 'Chargement de vos snippets...',
    'message.loadingSettings': 'Chargement des paramètres...',
    
    // Errors
    'error.failedToLoad': 'Échec du chargement',
    'error.failedToSave': 'Échec de la sauvegarde',
    'error.failedToDelete': 'Échec de la suppression',
    'error.fillAllFields': 'Veuillez remplir tous les champs',
    'error.passwordTooShort': 'Le mot de passe doit contenir au moins 6 caractères',
    'error.passwordsNoMatch': 'Les mots de passe ne correspondent pas',
    'error.incorrectPassword': 'Le mot de passe actuel est incorrect',
    
    // Auth
    'auth.welcomeBack': 'Bon Retour',
    'auth.createAccount': 'Créer un Compte',
    'auth.signIn': 'Connectez-vous pour accéder à vos snippets',
    'auth.joinSnippetNest': 'Rejoignez SnippetNest pour organiser votre contenu',
    'auth.email': 'Email',
    'auth.password': 'Mot de Passe',
    'auth.signInButton': 'Se Connecter',
    'auth.signUpButton': 'S\'Inscrire',
    'auth.noAccount': 'Vous n\'avez pas de compte ?',
    'auth.hasAccount': 'Vous avez déjà un compte ?',
    'auth.signUp': 'Inscrivez-vous',
    'auth.signInLink': 'Connectez-vous',
    
    // Landing
    'landing.title': 'Sauvegarder. Générer. Programmer.',
    'landing.subtitle': 'Snippets Sociaux, Plus Intelligents.',
    'landing.description': 'Boostez votre contenu avec des outils de snippets alimentés par IA. Créez, organisez et programmez votre contenu de médias sociaux en un seul endroit.',
    'landing.startFree': 'Commencer Gratuitement',
    'landing.features': 'Gestion de snippets riche en fonctionnalités',
    'landing.featuresDesc': 'Tout ce dont vous avez besoin pour rationaliser votre flux de travail de médias sociaux en un outil puissant.',
    'landing.testimonials': 'Aimé par les créateurs partout',
    'landing.testimonialsDesc': 'Rejoignez des milliers de créateurs de contenu qui ont révolutionné leur flux de travail de médias sociaux',
    'landing.pricing': 'Tarification simple et puissante',
    'landing.pricingDesc': 'Tout ce dont vous avez besoin pour une gestion sérieuse des médias sociaux en un seul plan',
    'landing.readyToLevel': 'Prêt à Faire Passer Votre',
    'landing.contentGame': 'Jeu de Contenu au Niveau Supérieur ?',
    'landing.startCreating': 'Commencez à créer, programmer et gérer du contenu de médias sociaux avec facilité — alimenté par IA.',
    'landing.startTrial': 'Commencer Votre Essai Gratuit',
    'landing.freeTrial': 'Essai gratuit de 7 jours',
    'landing.noCard': 'Aucune carte de crédit requise',
    'landing.cancelAnytime': 'Annulez à tout moment',
  },
  de: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.create': 'Snippet Erstellen',
    'nav.calendar': 'Kalender',
    'nav.settings': 'Einstellungen',
    'nav.signOut': 'Abmelden',
    
    // Dashboard
    'dashboard.welcome': 'Willkommen zurück',
    'dashboard.title': 'Content Dashboard',
    'dashboard.subtitle': 'Verwalten und organisieren Sie Ihre Social Media Snippets',
    'dashboard.createSnippet': 'Snippet Erstellen',
    'dashboard.calendarView': 'Kalenderansicht',
    'dashboard.search': 'Snippets nach Inhalt, Tags oder Plattform durchsuchen...',
    'dashboard.filters': 'Filter',
    'dashboard.noSnippets': 'Bereit zum Erstellen?',
    'dashboard.noSnippetsDesc': 'Beginnen Sie mit dem Aufbau Ihrer Content-Bibliothek mit KI-gestützten Snippets für alle Ihre sozialen Plattformen.',
    'dashboard.createFirst': 'Erstes Snippet Erstellen',
    'dashboard.noResults': 'Keine Snippets gefunden',
    'dashboard.noResultsDesc': 'Keine Snippets entsprechen Ihren aktuellen Filtern. Versuchen Sie, die Filtereinstellungen anzupassen.',
    'dashboard.clearFilters': 'Filter Löschen',
    'dashboard.totalSnippets': 'Alle Snippets',
    'dashboard.scheduled': 'geplant',
    
    // Stats
    'stats.total': 'Gesamt Snippets',
    'stats.scheduled': 'Geplante Beiträge',
    'stats.thisWeek': 'Diese Woche',
    'stats.aiGenerated': 'KI-Generiert',
    'stats.platformDistribution': 'Plattform-Verteilung',
    'stats.toneAnalysis': 'Content-Ton-Analyse',
    
    // Snippet Form
    'form.createSnippet': 'Neues Snippet Erstellen',
    'form.editSnippet': 'Snippet Bearbeiten',
    'form.manualEntry': 'Manuelle Eingabe',
    'form.aiGenerator': 'KI-Generator',
    'form.content': 'Inhalt',
    'form.contentPlaceholder': 'Schreiben Sie Ihr Snippet hier...',
    'form.platform': 'Plattform',
    'form.tone': 'Ton',
    'form.tags': 'Tags',
    'form.tagsPlaceholder': 'Tags hinzufügen (Komma oder Enter zum Trennen)',
    'form.schedule': 'Dieses Snippet planen',
    'form.goal': 'Was ist Ihr Content-Ziel?',
    'form.goalPlaceholder': 'z.B., Unser neues Produkt bewerben, Brancheneinblicke teilen, Meine Zielgruppe inspirieren...',
    'form.keywords': 'Schlüsselwörter',
    'form.keywordsPlaceholder': 'Schlüsselwörter hinzufügen (Komma oder Enter zum Trennen)',
    'form.generate': 'Snippet Generieren',
    'form.generating': 'Generiere...',
    'form.save': 'Snippet Speichern',
    'form.update': 'Snippet Aktualisieren',
    'form.cancel': 'Abbrechen',
    'form.characters': 'Zeichen',
    
    // Platforms
    'platform.instagram': 'Instagram',
    'platform.twitter': 'Twitter',
    'platform.linkedin': 'LinkedIn',
    'platform.tiktok': 'TikTok',
    
    // Tones
    'tone.professional': 'Professionell',
    'tone.casual': 'Lässig',
    'tone.humorous': 'Humorvoll',
    'tone.inspirational': 'Inspirierend',
    'tone.educational': 'Bildend',
    
    // Actions
    'action.copy': 'Kopieren',
    'action.edit': 'Bearbeiten',
    'action.delete': 'Löschen',
    'action.postNow': 'Jetzt Posten',
    'action.save': 'Speichern',
    'action.cancel': 'Abbrechen',
    'action.close': 'Schließen',
    'action.clearAll': 'Alle Löschen',
    
    // Settings
    'settings.title': 'Kontoeinstellungen',
    'settings.subtitle': 'Verwalten Sie Ihre Kontopräferenzen und Sicherheit',
    'settings.profile': 'Profilinformationen',
    'settings.displayName': 'Anzeigename',
    'settings.email': 'E-Mail-Adresse',
    'settings.memberSince': 'Mitglied Seit',
    'settings.changePassword': 'Passwort Ändern',
    'settings.currentPassword': 'Aktuelles Passwort',
    'settings.newPassword': 'Neues Passwort',
    'settings.confirmPassword': 'Neues Passwort Bestätigen',
    'settings.preferences': 'Präferenzen',
    'settings.theme': 'Theme',
    'settings.lightMode': 'Heller Modus',
    'settings.darkMode': 'Dunkler Modus',
    'settings.language': 'Sprache',
    'settings.emailNotifications': 'E-Mail-Benachrichtigungen',
    'settings.receiveEmails': 'E-Mail-Updates erhalten',
    'settings.saveSettings': 'Einstellungen Speichern',
    
    // Calendar
    'calendar.title': 'Content-Kalender',
    'calendar.subtitle': 'Planen und verwalten Sie Ihre Social Media Snippets',
    'calendar.scheduleSnippet': 'Snippet Planen',
    'calendar.filterContent': 'Geplanten Content Filtern',
    'calendar.totalScheduled': 'Gesamt Geplant',
    'calendar.month': 'Monat',
    'calendar.week': 'Woche',
    'calendar.day': 'Tag',
    'calendar.today': 'Heute',
    
    // Messages
    'message.copied': 'Inhalt in die Zwischenablage kopiert!',
    'message.snippetCreated': 'Snippet erfolgreich erstellt!',
    'message.snippetUpdated': 'Snippet erfolgreich aktualisiert!',
    'message.snippetDeleted': 'Snippet erfolgreich gelöscht!',
    'message.settingsSaved': 'Einstellungen erfolgreich gespeichert!',
    'message.passwordChanged': 'Passwort erfolgreich geändert!',
    'message.displayNameUpdated': 'Anzeigename erfolgreich aktualisiert!',
    'message.loading': 'Lädt...',
    'message.loadingSnippets': 'Lade Ihre Snippets...',
    'message.loadingSettings': 'Lade Einstellungen...',
    
    // Errors
    'error.failedToLoad': 'Laden fehlgeschlagen',
    'error.failedToSave': 'Speichern fehlgeschlagen',
    'error.failedToDelete': 'Löschen fehlgeschlagen',
    'error.fillAllFields': 'Bitte füllen Sie alle Felder aus',
    'error.passwordTooShort': 'Passwort muss mindestens 6 Zeichen lang sein',
    'error.passwordsNoMatch': 'Passwörter stimmen nicht überein',
    'error.incorrectPassword': 'Aktuelles Passwort ist falsch',
    
    // Auth
    'auth.welcomeBack': 'Willkommen Zurück',
    'auth.createAccount': 'Konto Erstellen',
    'auth.signIn': 'Melden Sie sich an, um auf Ihre Snippets zuzugreifen',
    'auth.joinSnippetNest': 'Treten Sie SnippetNest bei, um Ihren Content zu organisieren',
    'auth.email': 'E-Mail',
    'auth.password': 'Passwort',
    'auth.signInButton': 'Anmelden',
    'auth.signUpButton': 'Registrieren',
    'auth.noAccount': 'Haben Sie kein Konto?',
    'auth.hasAccount': 'Haben Sie bereits ein Konto?',
    'auth.signUp': 'Registrieren',
    'auth.signInLink': 'Anmelden',
    
    // Landing
    'landing.title': 'Speichern. Generieren. Planen.',
    'landing.subtitle': 'Soziale Snippets, Intelligenter.',
    'landing.description': 'Verstärken Sie Ihren Content mit KI-gestützten Snippet-Tools. Erstellen, organisieren und planen Sie Ihren Social Media Content an einem Ort.',
    'landing.startFree': 'Kostenlos Starten',
    'landing.features': 'Funktionsreiche Snippet-Verwaltung',
    'landing.featuresDesc': 'Alles was Sie brauchen, um Ihren Social Media Workflow in einem mächtigen Tool zu optimieren.',
    'landing.testimonials': 'Geliebt von Erstellern überall',
    'landing.testimonialsDesc': 'Schließen Sie sich Tausenden von Content-Erstellern an, die ihren Social Media Workflow revolutioniert haben',
    'landing.pricing': 'Einfache, mächtige Preisgestaltung',
    'landing.pricingDesc': 'Alles was Sie für seriöses Social Media Management in einem Plan brauchen',
    'landing.readyToLevel': 'Bereit, Ihr',
    'landing.contentGame': 'Content-Spiel zu Verbessern?',
    'landing.startCreating': 'Beginnen Sie mit dem Erstellen, Planen und Verwalten von Social Media Content mit Leichtigkeit — angetrieben von KI.',
    'landing.startTrial': 'Starten Sie Ihre Kostenlose Testversion',
    'landing.freeTrial': '7-tägige kostenlose Testversion',
    'landing.noCard': 'Keine Kreditkarte erforderlich',
    'landing.cancelAnytime': 'Jederzeit kündbar',
  }
};

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // Load language from localStorage or detect browser language
    const savedLanguage = localStorage.getItem('language') as Language | null;
    const browserLanguage = navigator.language.split('-')[0] as Language;
    const supportedLanguages: Language[] = ['en', 'es', 'fr', 'de'];
    
    const initialLanguage = savedLanguage || 
      (supportedLanguages.includes(browserLanguage) ? browserLanguage : 'en');
    
    setLanguageState(initialLanguage);
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    localStorage.setItem('language', newLanguage);
    
    // Update document language
    document.documentElement.lang = newLanguage;
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}