import { ref, computed } from 'vue';

const messages = {
  en: {
    welcome: 'Welcome to MedFusion AI',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    dashboard: 'Dashboard',
    admin_dashboard: 'Admin Dashboard',
    doctor_dashboard: 'Doctor Dashboard',
    patient_dashboard: 'Patient Dashboard',
    upload_xray: 'Upload X-ray',
    accept: 'Accept',
    reject: 'Reject',
    edit_notes: 'Edit Notes'
  },
  fr: {
    welcome: 'Bienvenue sur MedFusion AI',
    login: 'Connexion',
    register: 'S\'inscrire',
    logout: 'Déconnexion',
    dashboard: 'Tableau de bord',
    admin_dashboard: 'Tableau Admin',
    doctor_dashboard: 'Tableau Docteur',
    patient_dashboard: 'Tableau Patient',
    upload_xray: 'Téléverser un X-ray',
    accept: 'Accepter',
    reject: 'Refuser',
    edit_notes: 'Modifier les notes'
  }
};

const locale = ref('en');

export function useI18n() {
  function setLocale(l) { locale.value = l; }
  function t(key) {
    return messages[locale.value]?.[key] || messages['en'][key] || key;
  }
  return { locale, setLocale, t };
}
