// Firebase Modular SDK (v13.5.1)
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAnalytics,
  isSupported,
  logEvent
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// إعدادات مشروع Firebase الخاص بك
const firebaseConfig = {
  apiKey: "AIzaSyASSmdBESER-afKjwaAWr6ZT6XiRx0Oa6c",
  authDomain: "asdf-f64b2.firebaseapp.com",
  projectId: "asdf-f64b2",
  storageBucket: "asdf-f64b2.firebasestorage.app",
  messagingSenderId: "344455574267",
  appId: "1:344455574267:web:fd5a97e4482cea6a74b65e",
  measurementId: "G-E1WRDFLHXY"
};

// تهيئة التطبيق وقاعدة البيانات Firestore
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// تهيئة Analytics عند توفر الدعم في المتصفح
export let analytics = null;
const analyticsReady = isSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
    return analytics;
  })
  .catch(() => null);

// تسجيل حدث في Firebase Analytics
export async function trackEvent(eventName, params = {}) {
  try {
    const instance = analytics || (await analyticsReady);
    if (instance) {
      logEvent(instance, eventName, params);
    }
  } catch (err) {
    console.warn("Firebase Analytics event skipped:", err);
  }
}

// حفظ رسالة نموذج التواصل في Cloud Firestore
export async function submitContactMessage({ name, email, message }) {
  const docRef = await addDoc(collection(db, "messages"), {
    name: String(name || "").trim(),
    email: String(email || "").trim(),
    message: String(message || "").trim(),
    createdAt: serverTimestamp()
  });
  await trackEvent("contact_form_submit", { form_id: "contactForm" });
  return docRef;
}

// إتاحة خدمات Firebase لملف script.js
window.firebaseServices = {
  app,
  db,
  trackEvent,
  submitContactMessage
};
