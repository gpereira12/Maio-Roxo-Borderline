import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Configuração do Firebase Analytics e Core
const firebaseConfig = {
  apiKey: "AIzaSyC74Z0G5sREixKPAqukhy8eqmxPxpzTYTk",
  authDomain: "maio-roxo-lp.firebaseapp.com",
  projectId: "maio-roxo-lp",
  storageBucket: "maio-roxo-lp.firebasestorage.app",
  messagingSenderId: "227432158971",
  appId: "1:227432158971:web:a5a66e1db65711aaef425e"
};

// Inicializa o Firebase (evita inicialização múltipla no SSR/HMR)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Inicializa Analytics apenas no cliente
export const initAnalytics = async () => {
  if (typeof window !== "undefined") {
    const supported = await isSupported();
    if (supported) {
      return getAnalytics(app);
    }
  }
  return null;
};

export default app;
