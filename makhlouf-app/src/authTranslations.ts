// Textes de la connexion / création de compte (fusionnés avec translations.ts dans i18n.tsx)
export const AUTH_T:Record<'fr'|'en'|'ar',Record<string,string>>={
fr:{a_need:'Connexion requise',a_needd:'Connectez-vous ou créez un compte pour réserver une voiture.',
  a_li:'Se connecter',a_su:'Créer un compte',a_em:'E-mail',a_pw:'Mot de passe',a_lo:'Se déconnecter',
  a_noacc:'Pas encore de compte ? Créer un compte',a_hasacc:'Déjà un compte ? Se connecter',
  a_e_email:'E-mail invalide',a_e_pw:'6 caractères minimum',a_e_exists:'Cet e-mail est déjà utilisé',
  a_e_login:'E-mail ou mot de passe incorrect',a_mbl:'Connectez-vous pour voir vos réservations.'},
en:{a_need:'Login required',a_needd:'Log in or create an account to reserve a car.',
  a_li:'Log in',a_su:'Create account',a_em:'Email',a_pw:'Password',a_lo:'Log out',
  a_noacc:"No account yet? Create one",a_hasacc:'Already have an account? Log in',
  a_e_email:'Invalid email',a_e_pw:'At least 6 characters',a_e_exists:'This email is already in use',
  a_e_login:'Wrong email or password',a_mbl:'Log in to see your bookings.'},
ar:{a_need:'يجب تسجيل الدخول',a_needd:'سجّل الدخول أو أنشئ حسابًا لحجز سيارة.',
  a_li:'تسجيل الدخول',a_su:'إنشاء حساب',a_em:'البريد الإلكتروني',a_pw:'كلمة المرور',a_lo:'تسجيل الخروج',
  a_noacc:'ليس لديك حساب؟ أنشئ حسابًا',a_hasacc:'لديك حساب؟ سجّل الدخول',
  a_e_email:'بريد إلكتروني غير صالح',a_e_pw:'6 أحرف على الأقل',a_e_exists:'هذا البريد مستخدم بالفعل',
  a_e_login:'البريد الإلكتروني أو كلمة المرور غير صحيحة',a_mbl:'سجّل الدخول لعرض حجوزاتك.'},
};
