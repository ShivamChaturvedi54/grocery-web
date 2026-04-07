import { auth } from './firebase-config.js';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const provider = new GoogleAuthProvider();
const authBtn = document.getElementById('auth-btn');

export function initAuth() {
  // Listen for authentication state changes
  onAuthStateChanged(auth, (user) => {
    if (user) {
      authBtn.textContent = 'Sign Out';
      authBtn.title = `Logged in as ${user.displayName || user.email}`;
    } else {
      authBtn.textContent = 'Log In';
      authBtn.title = 'Log In with Google';
    }
  });

  // Handle Log In / Sign Out clicks
  authBtn.addEventListener('click', () => {
    if (auth.currentUser) {
      // User is logged in, perform sign out
      signOut(auth).catch(error => {
        console.error("Error signing out:", error);
      });
    } else {
      // User is logged out, trigger Google Sign-In
      signInWithPopup(auth, provider)
        .then((result) => {
          console.log("Successfully logged in:", result.user);
        })
        .catch((error) => {
          console.error("Error signing in:", error);
          if (error.code === 'auth/invalid-api-key') {
            alert("Firebase Login Failed: Please update your Firebase Config in src/firebase-config.js with your actual project keys.");
          }
        });
    }
  });
}
