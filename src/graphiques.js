import Chart from "chart.js/auto"

const ctx = document.querySelector("#stats-classes")

if (ctx) {
  new Chart(ctx, {
    // 1. le type de graphique
    type: "radar", 
    // 2. les données
    data: {        
      labels: ["Difficulté", "Plaisir", "Visuels", "longueur du jeu"],
      
      datasets: [
        { label: "Jeu", data: [5, 8, 7, 4],
        borderColor: "#f87171",      
    backgroundColor: "#f8717180", 
    },
      ]
    },
    // 3. les réglages
    options: {                                   
      plugins: {
        title: { display: true, text: "Le jeu" }
      }
    }
  })
}