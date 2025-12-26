<template>
  <div class="home">

    <!-- HERO -->
    <section class="hero">
      <div class="hero-content">
        <h1>Bienvenue à la Commune de Kikii</h1>
        <p>Transparence • Développement • Participation citoyenne</p>

        <div class="hero-buttons">
          <router-link to="/projets" class="btn">Voir les projets</router-link>
          <router-link to="/ressources" class="btn-outline">Explorer les ressources</router-link>
          <router-link to="/villages" class="btn">Voir les villages</router-link>
        </div>
      </div>
    
    </section>

    <!-- TOP 5 VILLAGES -->
    <section class="top-villages fade-in">
      <h2>Top 5 des villages les plus peuplés</h2>

      <div class="top-grid">
        <div
          v-for="v in top5Villages"
          :key="v.Village"
          class="top-card"
        >
          <h3>{{ v.Village }}</h3>
          <p><strong>Total :</strong> {{ totalPopulation(v) }} habitants</p>
        </div>
      </div>
    </section>

    <!-- PROJETS RÉCENTS -->
    <section class="section fade-in">
      <h2>Projets récents</h2>

      <div class="cards">
        <div
          v-for="p in recentProjets"
          :key="p.id"
          class="card"
        >
          <h3>{{ p.titre }}</h3>
          <p>{{ p.description ? p.description.substring(0, 100) + '...' : 'Aucune description.' }}</p>
          <router-link :to="'/projet/' + p.id" class="btn-small">
            Voir le projet
          </router-link>
        </div>
      </div>
    </section>

    <!-- MAP -->
    <section class="map-section fade-in">
      <h2>🗺️ Carte des ressources</h2>
      <div id="map"></div>
      <router-link to="/ressources" class="btn map-btn">Voir toutes les ressources</router-link>
    </section>

  </div>
</template>

<script>
import api from "../services/api";
import L from "leaflet";
import villagesData from "../villages.js"; // ✔ correct

export default {
  data() {
    return {
      villages: villagesData,
      top5Villages: [],
      recentProjets: [],
      map: null
    };
  },

  mounted() {
    // --- CHARGER PROJETS ---
    api.get("/projets")
      .then(res => {
        this.recentProjets = res.data.slice(0, 3);
      })
      .catch(err => console.error("Erreur projets :", err));

    // --- TOP 5 ---
    this.top5Villages = [...this.villages]
      .sort((a, b) => this.totalPopulation(b) - this.totalPopulation(a))
      .slice(0, 5);

    // --- CARTE ---
    this.initMap();
  },

  methods: {
    totalPopulation(v) {
      return (
        Number(v.Hommes) +
        Number(v.Femmes) +
        Number(v.Enfants_0_5_ans) +
        Number(v.Jeunes_5_8_ans) +
        Number(v.Jeunes_8_16_ans)
      );
    },

    initMap() {
      const el = document.getElementById("map");
      if (!el || this.map) return;

      this.map = L.map("map").setView([9.5, 2.3], 10);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png")
        .addTo(this.map);
    }
  }
};
</script>

<style scoped>
/* ANIMATIONS */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 0.8s forwards ease-out;
}
@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* HERO */
.hero {
  background: linear-gradient(135deg, #0b4f28, #0d6633);
  padding: 120px 20px;
  text-align: center;
  color: white;
}
.hero-buttons {
  margin-top: 25px;
}
.btn, .btn-outline {
  padding: 12px 18px;
  font-weight: 600;
  border-radius: 6px;
  margin: 5px;
  text-decoration: none;
  transition: 0.3s;
}
.btn {
  background: #ffffff;
  color: #0b4f28;
}
.btn:hover {
  background: #e8ffe8;
}
.btn-outline {
  border: 2px solid white;
  color: white;
}
.btn-outline:hover {
  background: rgba(255,255,255,0.2);
}

/* TOP 5 */
.top-villages {
  padding: 40px 20px;
  text-align: center;
}
.top-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 15px;
}
.top-card {
  background: #ffffff;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: transform .2s;
}
.top-card:hover {
  transform: translateY(-5px);
}

/* PROJETS */
.section {
  padding: 60px 20px;
  text-align: center;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 25px;
}
.card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform .2s;
}
.card:hover {
  transform: translateY(-5px);
}

.btn-small {
  display: inline-block;
  margin-top: 10px;
  background: #0b4f28;
  color: white;
  padding: 8px 12px;
  border-radius: 5px;
  text-decoration: none;
}

/* MAP */
#map {
  width: 100%;
  height: 350px;
  margin-top: 20px;
  border-radius: 10px;
}
</style>
