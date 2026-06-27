
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
   
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyC1fqVmQ-RLPhLPliS5tc0ghufCYfkT684",
    authDomain: "magic-store-d050a.firebaseapp.com",
    databaseURL: "https://magic-store-d050a-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "magic-store-d050a",
    storageBucket: "magic-store-d050a.firebasestorage.app",
    messagingSenderId: "15210264803",
    appId: "1:15210264803:web:9922c1f49bea4176176dd6",
    measurementId: "G-YL0H13ERB8"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  export{analytics};
