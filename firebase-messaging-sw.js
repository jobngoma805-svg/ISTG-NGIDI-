
importScripts("https://www.gstatic.com/firebasejs/12.6.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.6.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAtOYr3JcwySFxFIhxd5LCzCvHHjTkX8Ic",
  authDomain: "istg-ngidi.firebaseapp.com",
  projectId: "istg-ngidi",
  storageBucket: "istg-ngidi.firebasestorage.app",
  messagingSenderId: "217529039164",
  appId: "1:217529039164:web:700c662ea4bf44f08c0639"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "ISTG-NGIDI";
  const options = {
    body: payload.notification?.body || "Vous avez une nouvelle notification.",
    data: {
      url: "https://jobngoma805-svg.github.io/ISTG-NGIDI-/"
    }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
