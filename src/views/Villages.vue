<template>
  <div class="village-page">
    <h1 class="title">Population des Villages</h1>
    <p class="subtitle">Visualisation graphique et classement dynamique</p>

    <!-- GRAPH -->
    <div class="chart-container">
      <!-- La clé :key est importante pour forcer le rafraîchissement si nécessaire -->
      <Bar :data="chartData" :options="chartOptions" :key="sortOrder" />
    </div>

    <!-- SORTING -->
    <div class="sort-container">
      <label for="sort-select">Classer par population :</label>
      <select id="sort-select" v-model="sortOrder">
        <option value="desc">Du + grand au + petit</option>
        <option value="asc">Du + petit au + grand</option>
      </select>
    </div>

    <!-- LIST -->
    <div class="village-list">
      <div
        v-for="v in sortedVillages"
        :key="v.Village"
        class="village-item"
        :style="{ borderColor: colorByPopulation(totalPopulation(v)) }"
      >
        <h3>{{ v.Village }}</h3>
        <p>Total : <strong>{{ totalPopulation(v) }}</strong></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { Bar } from "vue-chartjs";
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// 🚨 CORRECTION DU CHEMIN D'IMPORTATION (Tentative C : chemin le plus probable)
// Si Villages.vue est dans src/views/ et villages.js est dans src/data/, ce chemin est correct.
// SINON, ajustez-le !
import villagesData from "../villages.js"; 

const villages = ref(villagesData);
const sortOrder = ref("desc");

const totalPopulation = (v) =>
  // S'assurer que les valeurs sont traitées comme des nombres avant l'addition
  Number(v.Hommes || 0) +
  Number(v.Femmes || 0) +
  Number(v.Enfants_0_5_ans || 0) +
  Number(v.Jeunes_5_8_ans || 0) +
  Number(v.Jeunes_8_16_ans || 0);

const sortedVillages = computed(() => {
  // On utilise une copie du tableau (spread operator [...]) pour le trier
  return [...villages.value].sort((a, b) =>
    sortOrder.value === "desc"
      ? totalPopulation(b) - totalPopulation(a)
      : totalPopulation(a) - totalPopulation(b)
  );
});

const colorByPopulation = (pop) => {
  if (pop > 1500) return "#d9534f"; // rouge (pour les grandes populations)
  if (pop > 800) return "#f0ad4e"; // orange (pour les moyennes)
  return "#5cb85c"; // vert (pour les petites)
};

const chartData = computed(() => {
  // Le graphique utilise le tableau trié pour que la visualisation corresponde à la liste
  const dataVillages = sortedVillages.value;

  return {
    labels: dataVillages.map((v) => v.Village),
    datasets: [
      {
        label: "Population totale",
        data: dataVillages.map((v) => totalPopulation(v)),
        backgroundColor: dataVillages.map(v => colorByPopulation(totalPopulation(v))),
        borderColor: dataVillages.map(v => colorByPopulation(totalPopulation(v))),
        borderWidth: 1,
      },
    ],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false, // Permet un meilleur contrôle de la hauteur
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Nombre d\'habitants'
      }
    },
    x: {
        // Optionnel : masquer les labels X si trop nombreux
    }
  },
  plugins: {
    legend: { display: false }, // Les barres parlent d'elles-mêmes
    tooltip: { mode: 'index' },
  },
};
</script>

<style scoped>
.village-page {
  padding: 30px;
  max-width: 1400px;
  margin: auto;
}
.title {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  color: #0b4f28;
}
.subtitle {
  text-align: center;
  margin-bottom: 30px;
  color: #666;
}
.chart-container {
  height: 400px; /* Définir une hauteur pour le graphique */
  max-width: 100%;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.sort-container {
  margin: 25px 0;
  text-align: right;
  padding: 0 20px;
}
.sort-container label {
    font-weight: 600;
    margin-right: 10px;
}
.sort-container select {
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #ccc;
    background: #fff;
    cursor: pointer;
}
.village-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 40px;
}
.village-item {
  border: 3px solid;
  padding: 15px;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s;
}
.village-item:hover {
    transform: translateY(-2px);
}
.village-item h3 {
    margin-top: 0;
    color: #0b4f28;
    font-size: 1.4em;
    border-bottom: 1px dashed #eee;
    padding-bottom: 5px;
}
.village-item p {
    font-size: 1.1em;
    margin: 5px 0 0 0;
}
</style>