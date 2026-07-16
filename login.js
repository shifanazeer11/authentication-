
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
  import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js"

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBeoBLiIVBhwZU2or13IIhT-ZaymF3KIPw",
    authDomain: "login-e032e.firebaseapp.com",
    projectId: "login-e032e",
    storageBucket: "login-e032e.firebasestorage.app",
    messagingSenderId: "989570366821",
    appId: "1:989570366821:web:b30148ecce65aa16f8758c",
    measurementId: "G-6GVJE75C6K"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth();
  // access the element
  let btn = document.querySelector('#submitbtn');

  // addingevent listners
btn.addEventListener('click', (e)=>{
  e.preventDefault();
  let email = document.querySelector('#email').value
    let password = document.querySelector('#password').value

    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert("login successfully ")
    window.location.href = "home.html";
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert("error password  ")
    // ..
  });


})