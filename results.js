// results.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase config (same)
const firebaseConfig = {
  apiKey: "AIzaSyASiebd3Qi0Gy4N3FOKRerQ2neExpYk1KM",
  authDomain: "bepoasevoting.firebaseapp.com",
  projectId: "bepoasevoting",
  storageBucket: "bepoasevoting.firebasestorage.app",
  messagingSenderId: "545965595989",
  appId: "1:545965595989:web:cb8bd9ccf77458b3e023dc"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Redirect if not logged in
onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.href = 'login.html'; // redirect if not logged in
  } else {
    loadResults();
  }
});

// Load and process votes
async function loadResults() {
  const votesRef = collection(db, 'votes');
  const snapshot = await getDocs(votesRef);

  const results = {}; // { "Kojo Mensah": 3, "Ama Serwaa": 5 }

  snapshot.forEach(doc => {
    const data = doc.data();
    const name = data.candidateName;
    const choice = data.choice;

    if (!name || choice !== "yes") return; // skip if name missing or it's not a vote

    results[name] = (results[name] || 0) + 1;
  });

  renderChart(results);
}

// Render chart
function renderChart(results) {
  const ctx = document.getElementById('barChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(results),
      datasets: [{
        label: 'Votes',
        data: Object.values(results),
        backgroundColor: '#1976d2'
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}